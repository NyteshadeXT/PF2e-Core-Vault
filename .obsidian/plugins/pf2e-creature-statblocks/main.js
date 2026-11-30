const { MarkdownRenderer, MarkdownRenderChild, Plugin, parseYaml } = require("obsidian");

const PF2_LAYOUT = /pathfinder\s*(?:2e|second edition)|\bpf\s*2e\b/i;
const NOTE_TYPE = new Map([["pf2eMonster", "Creature"], ["pf2eHazard", "Hazard"]]);
const TRAIT_FIELD = /^(rare|trait)_?\d+$/i;
const ATTRIBUTES = ["Str", "Dex", "Con", "Int", "Wis", "Cha"];

function scalar(value) {
    if (typeof value === "number") return String(value);
    if (typeof value === "string") return value.trim();
    // Unquoted Obsidian wikilinks in legacy frontmatter parse as nested arrays.
    if (Array.isArray(value) && value.length === 1 &&
        Array.isArray(value[0]) && value[0].length === 1) {
        return "[[" + scalar(value[0][0]) + "]]";
    }
    return "";
}

function label(value) {
    const text = scalar(value);
    const match = /^!?\[\[([^\]]+)\]\]$/.exec(text);
    return match ? match[1].split("|").at(-1) : text;
}

function key(value) {
    return label(value).toLowerCase();
}

function mapping(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
}

function parseBlock(source) {
    // Quote bare wiki and Markdown links used as scalar values by exporter templates.
    const input = source.replace(
        /^([ \t]*(?:-[ \t]+)?[\w]+:[ \t]+)(!?\[\[[^\r\n]+?\]\]|!?\[[^\r\n\]]*\]\([^\r\n]+\))([ \t]*(?:#.*)?)$/gm,
        (_, prefix, value, suffix) => prefix + JSON.stringify(value) + suffix
    );
    const data = parseYaml(input);
    if (!mapping(data)) throw new Error("Expected a YAML mapping");
    return data;
}

function blockSources(markdown) {
    const sources = [];
    let fence;
    for (const line of markdown.split(/\r?\n/)) {
        const match = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
        if (!fence) {
            if (match) fence = { marker: match[1], statblock: match[2].trim() === "statblock", lines: [] };
        } else if (match && match[1][0] === fence.marker[0] &&
            match[1].length >= fence.marker.length && !match[2].trim()) {
            if (fence.statblock) sources.push(fence.lines.join("\n"));
            fence = undefined;
        } else if (fence.statblock) {
            fence.lines.push(line);
        }
    }
    if (fence?.statblock) sources.push(fence.lines.join("\n"));
    return sources;
}

function isPF2(data, frontmatter = {}) {
    const layout = scalar(data.layout);
    if (layout && !PF2_LAYOUT.test(layout)) return false;
    return Boolean(PF2_LAYOUT.test(layout) || NOTE_TYPE.get(data.noteType) ||
        NOTE_TYPE.get(frontmatter.noteType) || /^(?:creature|hazard)\s+[+-]?\d+$/i.test(scalar(data.level)) ||
        Object.keys(data).some(field => TRAIT_FIELD.test(field)) ||
        ("armorclass" in data && ("abilities_mid" in data || "abilityMods" in data)));
}

function normalize(data, frontmatter, fallbackName) {
    const name = scalar(data.name ?? frontmatter.name ?? frontmatter.title) || fallbackName;
    const type = NOTE_TYPE.get(data.noteType) || NOTE_TYPE.get(frontmatter.noteType) ||
        (/^hazard\b/i.test(scalar(data.level)) ? "Hazard" : "Creature");
    const level = scalar(data.level ?? frontmatter.level);
    const normalized = { ...data, name, level: /^[+-]?\d+$/.test(level) ? type + " " + level : level || type };
    if (type === "Hazard" && !normalized.hazard) {
        const complex = traits(data).some(({ trait }) => key(trait) === "complex") ||
            (Array.isArray(frontmatter.tags) && frontmatter.tags.includes("complex"));
        normalized.hazard = complex ? "complex" : "simple";
    }
    return normalized;
}

function entries(value, fallback = "") {
    if (scalar(value)) return [{ name: fallback, desc: scalar(value) }];
    return (Array.isArray(value) ? value : [value]).flatMap(entry => {
        if (mapping(entry)) {
            const desc = scalar(entry.desc ?? entry.description);
            const name = scalar(entry.name) || (desc ? fallback : "");
            return name || desc ? [{ name, desc }] : [];
        }
        const desc = scalar(entry);
        return desc ? [{ name: fallback, desc }] : [];
    });
}

function stat(value, alternate, name) {
    const rows = entries(value).filter(row => row.desc || row.name);
    return rows.length ? rows : entries(alternate, name);
}

function signed(value) {
    const text = scalar(value);
    return /^\d+$/.test(text) ? "+" + text : text;
}

function list(value) {
    return Array.isArray(value) ? value.map(scalar).filter(Boolean).join(", ") : scalar(value);
}

function bonuses(value) {
    if (mapping(value)) return Object.entries(value);
    if (!Array.isArray(value)) return [];
    return value.flatMap(entry => mapping(entry) ?
        (entry.name ? [[entry.name, entry.value ?? entry.modifier ?? entry.desc]] : Object.entries(entry)) : []);
}

function printBonuses(pairs, boldLabels = false) {
    return pairs.flatMap(([name, value]) => {
        const amount = signed(value);
        if (!amount) return [];
        const visible = name.charAt(0).toUpperCase() + name.slice(1);
        return [(boldLabels ? bold(visible) : visible) + " " + amount];
    }).join(", ");
}

function makeRows(data) {
    const attributeMap = new Map(bonuses(data.attributes).map(([name, value]) => [key(name).slice(0, 3), value]));
    const abilityMods = Array.isArray(data.abilityMods) ? data.abilityMods :
        ATTRIBUTES.map(name => data[name.toLowerCase()] ?? attributeMap.get(name.toLowerCase()));
    const modifiers = printBonuses(ATTRIBUTES.map((name, index) => [name, abilityMods[index]]), true);
    const hazard = /^Hazard\b/i.test(data.level);
    const defense = entries(data.armorclass, "AC");
    if (!defense.length) {
        const saveMap = new Map(bonuses(data.saves).map(([name, value]) => [key(name).slice(0, 3), value]));
        const ac = [scalar(data.ac), scalar(data.acNote)].filter(Boolean).join(" ");
        const saves = printBonuses([
            ["Fort", data.fort ?? saveMap.get("for")],
            ["Ref", data.ref ?? saveMap.get("ref")],
            ["Will", data.will ?? saveMap.get("wil")]
        ], true);
        const text = [ac ? "**AC** " + ac : "", saves].filter(Boolean).join("; ");
        if (text) defense.push({ name: "", desc: text });
    }

    const hp = [scalar(data.hp), scalar(data.hpNote)].filter(Boolean).join(" ");
    const healthDetails = [["Hardness", data.hardness], ["Immunities", data.immunities],
        ["Weaknesses", data.weaknesses], ["Resistances", data.resistances]]
        .flatMap(([name, value]) => list(value) ? [bold(name) + " " + list(value)] : []);
    const health = [hp ? "**HP** " + hp : "", ...healthDetails].filter(Boolean).join("; ");
    const perception = [signed(data.modifier), list(data.senses)].filter(Boolean).join("; ");
    const skills = Array.isArray(data.skills) && data.skills.some(entry => mapping(entry) && "desc" in entry) ?
        entries(data.skills, "Skills") :
        entries(printBonuses(bonuses(data.skills)) || list(data.skills), "Skills");
    const speed = typeof data.speed === "number" ? data.speed + " feet" : list(data.speed);

    return {
        overview: [
            ...stat(data.perception, perception || undefined, hazard ? "Stealth" : "Perception"),
            ...entries(list(data.languages), "Languages"),
            ...skills,
            ...entries(modifiers),
            ...entries(list(data.items), "Items"),
            ...entries(data.abilities_top),
            ...(hazard ? entries(data.abilities_mid) : [])
        ],
        defense: [
            ...defense,
            ...stat(data.health, health),
            ...(!hazard ? entries(data.abilities_mid) : [])
        ],
        offense: [
            ...entries(speed, "Speed"),
            ...entries(data.attacks),
            ...entries(data.spellcasting, "Spells"),
            ...entries(data.abilities_bot)
        ]
    };
}

function traits(data) {
    const pairs = Object.keys(data).filter(field => TRAIT_FIELD.test(field))
        .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
    const result = [];
    const seen = new Set();
    const add = (value, kind) => {
        const trait = scalar(value);
        const id = key(trait);
        if (id && !seen.has(id) && !(kind === "rarity" && id === "common")) {
            seen.add(id);
            result.push({ trait, kind: kind === "rarity" ? id.replace(/[^a-z]/g, "") || "rarity" : kind });
        }
    };
    for (const field of pairs.filter(field => /^rare/i.test(field))) add(data[field], "rarity");
    add(data.rarity, "rarity");
    add(data.alignment, "alignment");
    add(data.size, "size");
    for (const field of pairs.filter(field => /^trait/i.test(field))) add(data[field], "trait");
    const extra = scalar(data.traits) ? [scalar(data.traits)] : data.traits;
    if (Array.isArray(extra)) {
        for (const trait of extra) add(trait, "trait");
    }
    return result;
}

function bold(name) {
    if (!name || name.startsWith("**")) return name;
    return "**" + name + "**";
}

function rowMarkdown({ name, desc }) {
    return [bold(name), desc].filter(Boolean).join(desc.startsWith("\n") ? "" : " ");
}

function portraitMarkdown(token) {
    const text = scalar(token);
    if (text.startsWith("![[") || text.startsWith("![")) return text;
    if (text.startsWith("[[") || /^\[[^\]]*\]\(/.test(text)) return "!" + text;
    if (/^https?:\/\/\S+$/i.test(text)) return "![](<" + text.replace(/[<>]/g, encodeURIComponent) + ">)";
    if (!/[\[\]\r\n]/.test(text)) return "![[" + text + "]]";
    return "";
}

class StatblockView extends MarkdownRenderChild {
    constructor(container, plugin, sourcePath, data) {
        super(container);
        this.plugin = plugin;
        this.sourcePath = sourcePath;
        this.data = data;
    }

    onload() {
        this.render().catch(error => {
            if (this.containerEl.isConnected) {
                this.containerEl.createDiv({ cls: "pf2-statblock-error", text: "PF2e Statblocks: " + error.message });
            }
        });
    }

    async render() {
        const data = this.data;
        const renderMarkdown = (text, el) =>
            MarkdownRenderer.render(this.plugin.app, text, el, this.sourcePath, this);
        const block = this.containerEl.createEl("article", { cls: "pf2-statblock" });
        const header = block.createEl("header", { cls: "pf2-statblock__header" });
        header.createSpan({ cls: "pf2-statblock__name", text: label(data.name) });
        header.createSpan({ cls: "pf2-statblock__level", text: data.level });

        const allTraits = traits(data);
        const pending = [];
        if (allTraits.length) {
            const strip = block.createDiv({ cls: "pf2-statblock__traits" });
            for (const { trait, kind } of allTraits) {
                const badge = strip.createDiv({ cls: "pf2-statblock__trait", attr: { "data-kind": kind } });
                if (trait.startsWith("[[")) pending.push(renderMarkdown(trait, badge));
                else badge.textContent = trait;
            }
        }

        const token = scalar(data.token ?? data.image ?? data.art);
        const image = token && portraitMarkdown(token);
        if (image) pending.push(renderMarkdown(image, block.createDiv({ cls: "pf2-statblock__portrait" })));

        for (const [kind, rows] of Object.entries(makeRows(data))) {
            if (!rows.length) continue;
            const section = block.createDiv({ cls: "pf2-statblock__section", attr: { "data-section": kind } });
            for (const row of rows) {
                const el = section.createDiv({ cls: "pf2-statblock__row" });
                pending.push(renderMarkdown(rowMarkdown(row), el));
            }
        }
        const source = scalar(data.sourcebook ?? data.source);
        if (source) pending.push(renderMarkdown(source, block.createEl("footer", { cls: "pf2-statblock__source" })));
        await Promise.all(pending);
    }

    onunload() {
        this.containerEl.replaceChildren();
    }
}

module.exports = class PF2eStatblocks extends Plugin {
    onload() {
        this.files = new Map();
        this.ready = false;
        this.stopped = false;
        this.revisions = new Map();
        this.listeners = new Set();
        this.resolvedListeners = new Set();
        this.whenReady = new Promise(resolve => { this.resolveReady = resolve; });

        this.registerMarkdownCodeBlockProcessor("statblock", this.processBlock.bind(this));
        this.registerEvent(this.app.metadataCache.on("changed", (file, text, cache) => {
            if (this.update(file, text, cache) && this.ready) this.notify();
        }));
        this.registerEvent(this.app.vault.on("delete", file => {
            this.invalidate(file.path);
            if (this.files.delete(file.path)) this.notify();
        }));
        this.registerEvent(this.app.vault.on("rename", (file, oldPath) => {
            this.invalidate(oldPath);
            const deleted = this.files.delete(oldPath);
            if (deleted) this.notify();
            if (file.extension === "md") void this.index(file).then(() => this.notify());
        }));

        // Expose the lookup interface used by initiative tools when replacing Fantasy Statblocks.
        const api = {
            render: (creature, container, display) => {
                const match = this.lookupRecord(creature.name);
                const data = { ...match?.block, ...creature, name: display ?? creature.name };
                return new StatblockView(container, this, match?.path ?? "", normalize(data, {}, "Creature"));
            },
            getVersion: () => ({ major: 4, minor: 0, patch: 0 }),
            getBestiary: () => this.bestiary(),
            getBestiaryCreatures: () => [...this.bestiary().values()],
            getBestiaryNames: () => [...this.bestiary().keys()],
            hasCreature: name => Boolean(this.lookup(name)),
            getCreatureFromBestiary: name => this.lookup(name),
            getCreature: async name => { await this.whenReady; return this.lookup(name); },
            isResolved: () => this.ready,
            onResolved: callback => {
                if (this.ready) callback();
                else this.resolvedListeners.add(callback);
                return () => this.resolvedListeners.delete(callback);
            },
            onUpdated: callback => {
                this.listeners.add(callback);
                return () => this.listeners.delete(callback);
            }
        };
        if (!window.FantasyStatblocks) {
            window.FantasyStatblocks = api;
            this.ownsAPI = true;
            this.app.workspace.trigger("fantasy-statblocks:loaded");
        }
        this.register(() => {
            this.stopped = true;
            this.resolveReady();
            if (window.FantasyStatblocks === api) delete window.FantasyStatblocks;
        });
        this.app.workspace.onLayoutReady(() => { if (!this.stopped) void this.indexVault(); });
    }

    invalidate(path) {
        const revision = (this.revisions.get(path) ?? 0) + 1;
        this.revisions.set(path, revision);
        return revision;
    }

    async index(file) {
        const path = file.path;
        const revision = this.invalidate(path);
        try {
            const text = await this.app.vault.cachedRead(file);
            if (!this.stopped && this.revisions.get(path) === revision) {
                this.update(file, text, this.app.metadataCache.getFileCache(file));
            }
        } catch (error) {
            if (this.app.vault.getAbstractFileByPath(path)) console.warn("PF2e Statblocks could not index", path, error);
        }
    }

    async indexVault() {
        const files = this.app.vault.getMarkdownFiles().filter(file => {
            const cache = this.app.metadataCache.getFileCache(file);
            return !cache?.sections || cache.frontmatter?.statblock ||
                cache.sections.some(section => section.type === "code");
        });
        for (let offset = 0; offset < files.length && !this.stopped; offset += 24) {
            await Promise.all(files.slice(offset, offset + 24).map(file => this.index(file)));
        }
        if (this.stopped) return;
        this.ready = true;
        this.resolveReady();
        for (const callback of this.resolvedListeners) callback();
        this.resolvedListeners.clear();
        if (this.ownsAPI) this.app.workspace.trigger("fantasy-statblocks:bestiary:resolved");
        this.notify();
    }

    update(file, text, cache) {
        this.invalidate(file.path);
        const frontmatter = cache?.frontmatter ?? {};
        const blocks = [];
        for (const source of blockSources(text)) {
            try {
                const data = parseBlock(source);
                if (isPF2(data, frontmatter) && (data.name || data.level || data.ac !== undefined ||
                    data.hp !== undefined || data.armorclass || data.attacks)) {
                    blocks.push(normalize(data, frontmatter, file.basename));
                }
            } catch {
                // A malformed block reports its own error when opened.
            }
        }
        if (!blocks.length && (frontmatter.statblock === true || frontmatter.statblock === "frontmatter") && isPF2(frontmatter)) {
            blocks.push(normalize(frontmatter, frontmatter, file.basename));
        }
        if (!blocks.length) {
            return this.files.delete(file.path);
        }
        this.files.set(file.path, { blocks, aliases: [file.basename, ...(Array.isArray(frontmatter.aliases) ? frontmatter.aliases : [frontmatter.aliases])] });
        return true;
    }

    notify() {
        for (const callback of this.listeners) callback();
        if (this.ownsAPI) this.app.workspace.trigger("fantasy-statblocks:bestiary:updated");
    }

    bestiary() {
        const result = new Map();
        for (const { blocks } of this.files.values()) {
            for (const block of blocks) {
                if (!result.has(block.name)) result.set(block.name, block);
            }
        }
        return result;
    }

    lookup(name, sourcePath = "") {
        return this.lookupRecord(name, sourcePath)?.block ?? null;
    }

    lookupRecord(name, sourcePath = "") {
        const target = key(name);
        if (!target) return null;
        const wikiTarget = /^!?\[\[([^|\]]+)/.exec(scalar(name));
        const dest = (wikiTarget?.[1] ?? label(name)).split("#")[0];
        const linked = sourcePath && this.app.metadataCache.getFirstLinkpathDest(dest, sourcePath);
        const matchRecord = record => record?.blocks.find(block => key(block.name) === target);
        const linkedRecord = linked && this.files.get(linked.path);
        if (linkedRecord) {
            return { path: linked.path, block: matchRecord(linkedRecord) || linkedRecord.blocks[0] };
        }
        let alias;
        for (const [path, record] of this.files) {
            const block = matchRecord(record);
            if (block) return { path, block };
            if (!alias && record.aliases.some(value => key(value) === target)) {
                alias = { path, block: record.blocks[0] };
            }
        }
        return alias ?? null;
    }

    async processBlock(source, el, ctx) {
        try {
            const data = parseBlock(source);
            const frontmatter = this.app.metadataCache.getCache(ctx.sourcePath)?.frontmatter ?? {};
            const isInline = isPF2(data, frontmatter);
            const reference = data.monster ?? (data.creature ?? (data.name && Object.keys(data).length === 1 ? data.name : undefined));
            const explicitOtherLayout = scalar(data.layout) && !PF2_LAYOUT.test(scalar(data.layout));
            if (explicitOtherLayout || (!isInline && !reference)) {
                el.createDiv({ cls: "pf2-statblock-error", text: "This statblock needs a Pathfinder 2e layout or a PF2e creature reference." });
                return;
            }

            let resolved = data;
            let renderPath = ctx.sourcePath;
            if (reference) {
                await this.whenReady;
                if (this.stopped) return;
                const match = this.lookupRecord(reference, ctx.sourcePath);
                if (!match) throw new Error("Could not find " + label(reference));
                const base = match.block;
                renderPath = match.path;
                resolved = { ...base, ...data, name: data.name === reference ? base.name : data.name ?? base.name };
            }
            const fileName = ctx.sourcePath.split("/").at(-1)?.replace(/\.md$/i, "") || "Statblock";
            ctx.addChild(new StatblockView(el, this, renderPath, normalize(resolved, frontmatter, fileName)));
        } catch (error) {
            el.createDiv({ cls: "pf2-statblock-error", text: "PF2e Statblocks: " + error.message });
        }
    }
};
