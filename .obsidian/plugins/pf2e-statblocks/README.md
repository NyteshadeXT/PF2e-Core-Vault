# PF2e Statblocks

An Obsidian plugin for PF2e creature and hazard statblocks. It reads the `statblock` YAML emitted by PF2e Exporter and existing notes using Pathfinder 2e layouts. The default layout follows the Monster Core statblock hierarchy with a compact title, colored traits, and rules between the overview, defenses, and offenses. Source credits and token art are displayed when provided.

## Install

1. Close Obsidian or disable Fantasy Statblocks in your vault.
2. Extract the `pf2e-statblocks` folder into your vault's `.obsidian/plugins/` directory. The files should be at `.obsidian/plugins/pf2e-statblocks/main.js`, `manifest.json`, and `styles.css`.
3. Open or reload Obsidian and enable **PF2e Statblocks** under **Settings → Community plugins**. Keep Fantasy Statblocks disabled in this vault because both plugins register the `statblock` code fence.
4. Enable **Pathfinder 2E Action Icons** to render `pf2:1`, `pf2:2`, `pf2:3`, `pf2:0`, `pf2:r`, and `pf2:p` as icons. The action codes are readable inline code when that plugin is disabled.
5. Open an exported note in Reading view or Live Preview. You can also copy the block from [Example.md](Example.md) into a vault note.

Keep the default PF2e Exporter actor and hazard templates in Foundry. Existing exports using those templates can be used directly. Exporter column settings are ignored in favor of the responsive book-style layout.

## Vault notes and other plugins

Inline PF2e blocks can use the exporter's fields, including `rare_03`, numbered `trait_XX`, `abilityMods`, `armorclass`, `health`, `abilities_top`, `abilities_mid`, `attacks`, and `abilities_bot`. Markdown stays active in descriptive rows. Use `layout: Basic Pathfinder 2e Layout` when the data format otherwise does not identify itself as PF2e.

Use `monster: "Creature Name"` or `monster: "[[Path/Creature Note]]"` inside another `statblock` fence to reuse an indexed creature, with optional field overrides. The index reads PF2e blocks from the vault and recognizes PF2e frontmatter records marked `statblock: true` or `statblock: frontmatter`. It provides a subset of the Fantasy Statblocks v4 bestiary API for initiative tools, including lookup by name and the original `ac`, `hp`, and `modifier` fields. Settings, imported bestiary records saved inside Fantasy Statblocks, custom layout definitions, dice integrations, and other RPG systems are outside this replacement's scope.

## Customize the look

Create a CSS snippet under `.obsidian/snippets/` and enable it in **Settings → Appearance → CSS snippets**. For example:

```css
body .pf2-statblock {
    --pf2-font-size: 0.95rem;
    --pf2-trait-bg: #45332a;
    --pf2-portrait-display: none;
    --pf2-source-display: none;
}

.theme-dark .pf2-statblock {
    --pf2-surface: #24211d;
    --pf2-ink: #f2e9da;
    --pf2-rule: #a89a87;
    --pf2-link: #a6d1b1;
}
```

See `styles.css` for the complete variables and selectors. Section hooks are `[data-section="overview"]`, `[data-section="defense"]`, and `[data-section="offense"]`.

- [Fantasy Statblocks](https://github.com/obsidian-ttrpg-community/fantasy-statblocks)
- [PF2e Exporter](https://github.com/MostTornBrain/pf2e-md-exporter)
- [Pathfinder 2E Action Icons](https://github.com/thiagocoutinhor/pf2-action-icons)
