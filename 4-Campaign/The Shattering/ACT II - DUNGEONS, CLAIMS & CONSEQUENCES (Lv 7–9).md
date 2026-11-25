---
tags:
  - "#Adventure"
art: zz-Attachments/Assets/PlaceholderImage.png
quicknote: ""
whichparty: "[[The Shattering Dashboard]]"
adventure_status: Not Started
adventure_level: 7th to 9th
---

> [!metadata|metadata]- Metadata 
>> [!metadata|metadataoption]- System
>> #### System
>>  |
>> ---|---|
> **Tags** | `INPUT[Tags][inlineListSuggester:tags]` |
>
>> [!metadata|metadataoption]- Art
>> #### Art
>>  |
>> ---|---|
>> **Art** | `INPUT[imageSuggester(optionQuery("")):art]` |
>
>> [!metadata|metadataoption]- Info
>> #### Info
>>  |
>> ---|---|
>> **Aliases** | `INPUT[list:aliases]` |
>> **Quick Notes** |  `INPUT[textArea:quicknote]`
>> **Which Party** | `INPUT[Null][suggester(optionQuery(#Party AND !"z_Templates"), useLinks(partial)):whichparty]` |
>> **Adventure Status** | `INPUT[Status][:adventure_status]` |
>> **Adventure Level**|`INPUT[textArea:adventure_level]`|

> [!infobox]
> `VIEW[!\[\[{art}\]\]][text(renderMarkdown)]`
> #### Adventure Info
>  |
> ---|---|
> **Party** | `VIEW[{whichparty}][link]` |
> **Status** | `VIEW[{adventure_status}]` |
> **Adventure Level** | `VIEW[{adventure_level}]` |

> [!metadata|quests]- Quests
> ```dataview
> TABLE without id file.link AS "Name", join(aliases, ", ") AS Aliases, quicknote AS Notes, status AS Status
> FROM "5-World"
> WHERE econtains(tags, "Quest") AND econtains(adventure, this.file.link)
> SORT file.name ASC
> ```

# Act II - Dungeons, Claims and Consequences
## Chapter 1 — The Deep Hallow Dungeon

**I’d use a Castlemere recovery team for the encounter, then end with evidence that the Dungeon’s influence has reached Springrun.** That brings both of your Act 2 conflicts into play: people competing over the Dungeon, and the Dungeon exceeding everyone’s expectations.

For a six-week break, I’d aim for a cliffhanger with a clear, memorable image and an immediate question to answer when you return.

### The encounter: “For the Safety of the Frontier”

As the PCs prepare to leave the vicinity of the Dungeon, another group emerges behind them. These are **Castlemere-sponsored adventurers carrying a limited commission to survey the entrance and recover dangerous materials.** Their leader has decided that this gives her authority over everyone else’s discoveries.

They have survived their expedition, but barely. One has a splinted arm. Another carries a wrapped bundle that occasionally shines through the cloth. Their exhaustion makes them more dangerous: they desperately need something to show for their losses.

Their leader calls out:

> “You there. Hold a moment.”
> 
> The woman descending from the archway wears Castlemere’s colors over battered armor. Her eyes settle on your packs.
> 
> “By commission of Castlemere, materials recovered from this site must be examined before entering a settlement. Set your packs down. Anything hazardous comes with us.”

**Their real objective:** secure one valuable Dungeon discovery and the party’s account of the interior. They would prefer to obtain both through intimidation.

**Their justification:** they witnessed something inside that genuinely frightened them. They believe uncontrolled exploration could endanger the frontier. That belief conveniently supports their desire to control the rewards.

Use four distinct personalities:

|Member|What they want|What could change their behavior|
|---|---|---|
|**Captain Veyra Holt**, expedition leader|Return with proof that her expedition succeeded|A credible agreement that preserves her standing|
|**Orren Pell**, contracted arcanist|Examine a particular discovery the PCs carry|Access to study it, without taking possession|
|**Brannic Vale**, hired enforcer|Get paid and get home|Serious resistance or evidence Veyra exceeded her commission|
|**Tessa Reed**, local guide|Leave before anyone else dies|The PCs openly challenging the attempted seizure|

Veyra’s commission authorizes her to lead **her own expedition**. It grants no authority to search travelers or confiscate Springrun’s discoveries. Let the players uncover that through questions, inspecting the document, or pressing the other team members.

**Make the hostility tangible.** While Veyra speaks, Brannic moves to block the trail. Orren points at a specific visible item:

> “That one. Whatever else they’re carrying, we need that one.”

That turns a vague disagreement into a decision the players can act on.

Possible resolutions:

- **Negotiation:** exchange limited information or agree to an examination in Springrun with witnesses.
    
- **Intimidation or exposure:** force Veyra to retreat from her claim, earning a recurring rival.
    
- **Combat:** the team tries to seize the chosen object and withdraw. They surrender or retreat when the fight turns decisively against them.
    
- **An unexpected alliance:** Tessa reveals what happened to their missing companion, giving both groups a reason to cooperate.
    

I’d make this a **moderate encounter if the PCs are depleted**, with the confrontation itself providing the tension. Exact creatures and numbers should wait on their current level and condition.

One useful revelation, regardless of resolution:

> “We marked every junction,” Tessa says. “On the way back, the marks were still there. The junctions weren’t.”

That reinforces the living Dungeon without explaining it.

At the start of the encounter, place the following foes on the map: 
 - 1: [[Watchmage]]
 - 1: [[3-Rules/Bestiaries/NPC Core/W/Watch Officer|Watch Officer]]
 - 1: [[3-Rules/Bestiaries/NPC Core/T/Tracker|Tracker]]
 - 1: [[Captain Of The Guard-Weak]]

```encounter
name: Saftey of the Frontier
party: The Shattering
creatures:
 - 1: [[Watchmage, Orren Pell]]
 - 1: [[Watch Officer, Brannic Vale]]
 - 1: [[Tracker, Tessa Reed]]
 - 1: [[Weak Captain Of The Guard, Captain Veyra Holt]]
```

#### Tactics
Use a broad clearing with scattered trees and fallen logs. Veyra and Brannic advance together, Orren stays behind them, and Tessa moves outward to establish bow range. Give both sides access to cover and room to maneuver.

Their objective remains **compelling surrender and taking the Dungeon discovery**. They stop attacking fallen PCs and demand capitulation when they gain an advantage. If two team members fall, or Veyra falls and Orren comes under pressure, the survivors attempt to negotiate or retreat. That leaves room for these NPCs to become recurring rivals while still delivering a serious fight tonight.

**Veyra Holt — Weak Captain of the Guard** I would have her fight beside Brannic, pushing an opposing frontline character away from Orren or opening a route toward whoever carries the desired discovery.
**Orren Pell — Watchmage** Open with **haste on Veyra** if she can immediately engage. Use **slow** against a PC applying significant pressure. Support with bow attacks while keeping the two melee fighters between himself and the party.
**Brannic Vale — Watch Officer** Use him to establish flanking with Veyra or intercept a PC approaching Orren. His lower level makes him a manageable target, but ignoring him allows the Castlemere formation to function.
**Tessa Reed — Tracker** Position Tessa along the clearing’s edge, targeting whichever PC threatens Orren. She can remain the team’s reluctant participant, but **have her fight initially** if you want the full Severe encounter. Her objections become consequential when the team starts losing.

Making their way back to Springrun the players share their discoveries in the Dungeon with Edrik Hallowmere. He informs them that strange things and equipment with the mark the player have found have been slowly showing up in the village, usually from traveling merchants. Of particular interest is Quintessence. He gets master crystalwright Talandra Bael who becomes extremely excited recognizing this as the same energy found in Aetheric Crystals, but stable, not chaotic. The players share one with her and she promptly takes it to her underground workshop. While she is leaving Edrik convinces the players to head back to the Deep Wilds Dungeon. Suddenly, a loud rumble and the ground shaking sort of explosion occurs.

## Chapter 2: The Quintessence Breakthrough
> [!note]+ Read Aloud
> The rumble grows into a deafening crack, and the floor beneath your feet lurches violently. Somewhere beyond Pearl Hall, a tremendous boom rolls through Springrun. Windows rattle. Dust cascades from the ceiling, and a chorus of startled cries rises from the streets outside. Then, as suddenly as it began, the shaking stops.
> 
> For a moment, there is silence. 
> 
> A strange violet-blue light begins to flicker through the windows. Outside, the crystal lamps lining the streets flare to life, each burning brighter than you've ever seen. Edrik Hollowmere stares toward the Ember Bank.
> 
> "Talandra's workshop..."
> 
> Another tremor passes beneath your feet.
> 
> "Whatever she's done, it isn't finished. We need to get down there."

#### Scene objectives
This opening should be energetic, but not immediately turn into a conventional combat encounter. Instead, give the party a chance to experience Springrun reacting to an unexpected catastrophe. As the PCs travel toward the workshop, describe several strange occurrences:
- A crystal-powered water pump begins operating at several times its normal capacity, bursting a distribution pipe.
- Streetlights burn with a steady white-violet radiance instead of their usual fluctuating colors.
- An old, broken crystal-powered mechanism suddenly starts working again.
- A faint harmonic vibration can be felt through the ground, growing stronger toward Talandra's workshop.

These phenomena are not random magical effects. They're the result of energy becoming synchronized across connected Aetheric systems.

### Encounter 1: The Crystalwright's Workshop
The workshop lies beneath a reinforced stone structure on the Ember Bank. Its main entrance has partially collapsed, but a narrow service passage remains accessible. Inside, the party discovers that the explosion has damaged several chambers, leaving the main experimental apparatus operating without supervision. Talandra is alive, but trapped behind a fallen structural support near the primary regulator.

![[aetheric-syphon-damaged.png|hm-sm right]]

> [!note]+ Read Aloud
> Beyond the furnace chamber, a reinforced passage leads deeper beneath Springrun. The air grows noticeably cooler, though the acrid smell of scorched metal and burning ozone hangs heavily in the passage. Ahead, a pair of heavy bronze doors stands partially open, one twisted from its hinges. Beyond them, the laboratory is in ruins.
> 
> Dominating the far end of the chamber is an enormous apparatus of brass, copper, and thick crystalline glass. A massive horizontal tube stretches between two rune-engraved containment rings, its once-pristine surface fractured by a web of jagged cracks. Within, faint tendrils of violet energy flicker and writhe, occasionally escaping through the damaged glass in brilliant arcs that dance across the surrounding machinery.
> 
> A broken conduit lies twisted upon the floor, spilling wisps of luminous energy that slither across the stone before dissipating into the air. Overhead, a shattered containment ring hangs precariously from heavy chains, its runes flashing erratically. Smoke curls from ruptured pipes, and the floor is littered with broken crystal, scattered instruments, and chunks of fallen masonry. Every few moments, a sharp crack echoes through the chamber as another discharge leaps from the damaged apparatus, briefly illuminating the wreckage in harsh violet light.
> 
> Then, beneath the hiss of escaping energy, you hear something else. A voice.
> 
> "Help! Over here!"
> 
> To your left, partially obscured by a collapsed workbench and a tangle of shattered machinery, you spot Talandra Bael. A heavy brass support has fallen across her lower body, pinning her beneath the wreckage. Her face is streaked with soot and blood, and one arm stretches desperately toward you. "Don't touch the syphon!" she shouts, wincing as another tremor rattles the chamber. "The containment matrix is broken! I can't stop the flow!"
> 
> A deep, resonant hum begins to build within the apparatus. The remaining energy inside the glass tube briefly flares, then dims. Talandra's expression changes from pain to sudden terror. "The Quintessence... it's burning through its energy faster than I ever imagined!"
> 
> She looks toward the fractured syphon, then back at you. "When it's exhausted, the energy inside that thing will turn chaotic again. The containment matrix won't survive it!"
> 
> Another crack splits the glass, sending a brilliant arc of violet energy across the chamber. "You have to shut it down. Before that happens!"

#### The experimental regulator
At the center of the workshop stands a large apparatus of copper conduits, rotating crystal arrays, and engraved containment rings. The Quintessence is suspended within the apparatus, glowing with a soft, perfectly uniform light. Around it, six Aetheric Crystals burn with intense violet energy. The crystals themselves are not malfunctioning. They are functioning too well. The Quintessence has eliminated the fluctuations that ordinarily limit their output, allowing energy to flow through the apparatus faster than its conduits can safely transfer it.

#### Running the challenge

| Element          | Recommendation                                       |
| ---------------- | ---------------------------------------------------- |
| Primary DC       | 20 (standard level 5 DC)                             |
| Difficult DC     | 22                                                   |
| Challenge goal   | 10 Victory Points and all three conduits isolated    | 
| Critical success | 2 VP                                                 |
| Success          | 1 VP                                                 |
| Failure          | No VP                                                |
| Critical failure | No VP, increase pressure by 1                        |
| Round Success    | Party earns at least 2 VP                            |
| Round Failure    | Party earns fewer then 2 VP increasing pressure by 1 |

There are three-stages to this encounter with the outcomes of stages one and two determined by a victory point challenge.

 **Stage 1:  Rescue Talandra**
The party must reach her through unstable wreckage while avoiding intermittent energy discharges. [[Skills#Athletics|Athletics]], [[Skills#Acrobatics|Acrobatics]], [[Skills#Crafting|Crafting]], or appropriate spells could provide solutions to getting to Talandra. Once she has been reached the players can see she's been trapped under a brass support.  This can be lifted with a DC 22 [[Skills#Athletics|Athletics]] check, dismantled with a DC 20 [[Skills#Crafting|Crafting]] or appropriate spell.

Once freed, Talandra can provide assistance by identifying the correct containment glyphs or explaining how to disconnect the conduits. Mechanically, she could provide a +1 circumstance bonus to one relevant check each round through Aid, without needing to roll.

**Stage 2: Contain the Overload**
The players must stabilize or disconnect three overloaded distribution conduits. Each presents a different obstacle, rewarding teamwork and creative solutions. Failed attempts produce localized energy surges, environmental damage, or additional complications.

| Conduit               | Problem                                            | Suggested skills                | Completion |
|-----------------------|----------------------------------------------------|---------------------------------|------------|
| Primary Intake        | Drawing excessive energy from the Aetheric Crystal | Crafting DC 20, Arcana DC 22    | 3 VP       |
| Containment Channel   | Fractured runes allowing energy to escape          | Arcana DC 20, Occultism DC 22   | 3 VP       |
| Distribution Manifold | Overloaded conduits feeding the workshop           | Crafting DC 20, Athletics DC 22 | 4 VP       |

**Stage 3: Shut Down the Regulator**
With the distribution conduits isolated, the party can safely shut down the central regulator. Alternatively, a sufficiently clever solution might allow the apparatus to continue operating at reduced output, preserving the breakthrough.

**Emergency shutdown:** A character uses [[Skills#Crafting|Crafting]] or [[Skills#Arcana|Arcana]] DC 20 to disengage the central containment assembly. Success safely terminates the experiment. Failure costs one additional round; critical failure also increases System Pressure.

**Preserve the breakthrough:** A character attempts to maintain a controlled energy flow while disengaging the overloaded components. This requires two successful DC 24 checks before the deadline. Success preserves the experimental apparatus and some of Talandra's research. Failure forces the party to attempt an emergency shutdown.

**Experimental Regulator — Round Outcomes**

| Round | Success — Stabilization                                                                                                                                  | Failure — Escalating Overload                                                                                                                                                |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | The nearest conduit shudders as its runes settle into a steady violet glow. The violent humming briefly subsides.                                        | A sharp crack echoes through the chamber as fresh fractures spread across the syphon's glass tubing. Violet sparks scatter across the floor.                                 |
| 2     | A series of containment glyphs ignite in sequence, redirecting the excess energy. The frantic pulsing of the apparatus begins to slow.                   | The containment rings begin vibrating violently. A jagged arc of energy lashes outward, scorching the nearby stonework.                                                      |
| 3     | One of the overloaded conduits falls silent as its flow is successfully isolated. The pressure within the central chamber visibly decreases.             | A tremendous metallic groan fills the room. One of the syphon's supporting braces buckles, sending fragments of masonry crashing to the floor.                               |
| 4     | The remaining energy begins flowing through the intact conduits in controlled pulses. The fractured glass stops spreading its cracks.                    | The Quintessence flickers ominously. Its once-steady glow begins fading as the energy sustaining its stabilizing influence rapidly diminishes.                               |
| 5     | The syphon's containment runes flare in unison, and the remaining conduits begin shutting down. The violent discharges grow fewer and weaker.            | A deafening explosion tears through a damaged conduit. A wave of violet energy sweeps across the chamber, and the entire apparatus begins shaking uncontrollably.            |
| 6     | With a final resonant hum, the regulator's remaining energy dissipates harmlessly. The syphon falls silent, leaving only drifting wisps of violet light. | The Quintessence crumbles into dust. The stabilized energy instantly reverts to chaos, erupting through the shattered containment matrix in a devastating magical discharge. |

These descriptions work best as a progression of the apparatus's overall condition rather than six predetermined events. At the end of each round, determine whether the party collectively succeeded or failed, then narrate the appropriate outcome. Also give the players a clear indication of how close they are to disaster. As the challenge progresses, the Quintessence should visibly diminish, regardless of whether they're succeeding. Their successes reduce the amount of energy remaining in the system before it is exhausted.

One important distinction: A successful sixth round should not automatically mean the party wins if they haven't accumulated enough Victory Points. Instead, use the final success description when they reach the required VP threshold. If time runs out first, the Quintessence is exhausted and the remaining energy erupts chaotically.

This makes the ultimate outcome depend on their accumulated progress while still allowing every round to feel meaningful.

**Possible outcomes**

|Result|Consequence|
|---|---|
|Complete Success|Talandra rescued, syphon safely shut down or preserved, workshop largely intact. Any unconsumed Quintessence can be recovered.|
|Partial Success|Catastrophe prevented, but the syphon is destroyed or severely damaged. Talandra may survive, depending on whether the party rescued her. The Quintessence may be exhausted.|
|Failure|The Quintessence is exhausted before containment. The remaining energy becomes chaotic, causing a major discharge that destroys the syphon and damages the workshop. Talandra's survival depends on the party's actions.|

### Encounter 2: The breakthrough — What Talandra discovered
Following the events in her underground workshop, master crystalwright Talandra Bael begins to explain the significance of her experiment.

Although the damage to her laboratory is considerable, Talandra is far more interested in what she has discovered than in what she has lost. Her experiment has demonstrated something that crystalwrights have struggled to achieve since the Shattering: the stabilization of chaotic Aetheric energy. For the first time, she has successfully extracted energy from an Aetheric Crystal without the substantial losses ordinarily associated with its chaotic nature. Quintessence may allow existing Aetheric technology to operate with unprecedented efficiency, potentially transforming everything from the furnaces that sustain frontier settlements to the sophisticated magical devices used by master craftsmen.

However, Talandra's discovery comes with significant limitations. Quintessence is consumed as it stabilizes Aetheric energy, and its effectiveness is limited by the amount of energy passing through it. Furthermore, her experiment has demonstrated that existing Aetheric technology cannot safely accommodate the enormous energy flows made possible by Quintessence without substantial modification. Despite these dangers, Talandra is convinced that she has discovered something that could fundamentally change the future of Aetheria Fracta.

**If the Quintessence survives:**
> [!note]+ Read Aloud
> Talandra slowly lowers herself onto a nearby stool, brushing soot and dust from her sleeves. Despite her injuries, her eyes remain fixed on the pale, softly glowing Quintessence resting in her palm. For several moments, she says nothing. Then a broad, almost disbelieving smile spreads across her face. "I can't believe it. It really worked!"
> 
> She gestures excitedly toward the damaged Syphon. "Twenty years. Twenty years we've been trying to tame the energy left behind by the Shattering. We've built dampeners, regulators, containment matrices. All to keep the crystals from tearing themselves apart." he raises the Quintessence. "And this... this does it naturally."
> 
> Her voice softens. "It's not another kind of power. It's the same power. But where ours fights against itself, this is... complete." She studies the tiny object, turning it slowly between her fingers. "I watched it happen. The fluctuations simply... stopped. The energy became perfectly uniform. I've never seen anything like it."
> 
> She looks toward the ruined machinery. "Of course, I hadn't anticipated quite how much energy that would release." Her expression becomes serious. "Do you actually understand what you've brought back from that place?"

**If the Quintessence was exhausted:**
> [!note]+ Read Aloud
> Talandra kneels beside the damaged Syphon, carefully brushing a small quantity of pale, lifeless dust into a shallow brass dish. Her hands tremble slightly, though whether from exhaustion or excitement is difficult to tell. "I can't believe it. It really worked!"
> 
> She looks up at you, her expression almost feverish. "Twenty years. Twenty years we've been trying to tame the energy left behind by the Shattering. We've built dampeners, regulators, containment matrices. All to keep the crystals from tearing themselves apart." She gestures toward the dust. "And this... this did it naturally."
> 
> For a moment, her excitement falters. "Until it ran out."
> 
> She examines the residue with a mixture of fascination and disappointment. "It's the same energy. I'm certain of it. But where the energy in our crystals fights against itself, this was... complete." She rises slowly, looking toward the shattered apparatus. "The Syphon wasn't failing because the Quintessence was unstable. It was failing because the energy flowing through it was greater than anything I'd ever designed it to withstand."
> 
> She turns toward you. "Do you actually understand what you've brought back from that place?"

Talandra believes Quintessence could eventually make Aetheric technology dramatically more efficient, safer, and more reliable. However, the experiment also reveals important limitations. Quintessence is a regulator, not an unlimited energy source. The power still comes from Aetheric Crystals. Quintessence allows that energy to be transferred and used more efficiently. The amount of energy that can be stabilized is limited. A single unit of Quintessence can regulate only a finite amount of energy throughput before the system exceeds its capacity. Existing technology must be redesigned. Simply adding Quintessence to conventional Aetheric machinery is dangerous because the resulting power output can exceed the tolerances of the equipment. These limitations keep the discovery revolutionary without making it immediately capable of solving every technological problem in the setting.

| Player Question                           | Talandra's Response                                                                                                                                   |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| What exactly is Quintessence?             | "I don't know. Not truly. But whatever it is, its energy is remarkably similar to what we extract from Aetheric Crystals."                            |
| Why did the Syphon explode?               | "Because it worked too well. The Quintessence stabilized the energy, and my Syphon drew more than its containment enchantments could handle."         |
| Does this mean Quintessence is dangerous? | "Not inherently. The danger came from my apparatus. I designed it to handle chaotic energy, not the enormous flow of stabilized energy."              |
| Can you make more Quintessence?           | "Not with anything I know. If it can be manufactured, I haven't the slightest idea how."                                                              |
| Can it be reused?                         | "Only until its stored energy is exhausted. Then it crumbles into dust. I suspect the rate of consumption depends on how much energy it stabilizes."  |
| Could it replace Aetheric Crystals?       | "No. That's what makes this so remarkable. We would still need the crystals. Quintessence simply allows us to use their energy far more efficiently." |
| What could it be used for?                | "Furnaces, enchanted tools, magical transportation, perhaps even the greater workings."                | 
| What do you need now?                     | "More Quintessence. And time. I need to understand how it works, how quickly it's consumed, and whether the process can be controlled safely."        |

#### What actually happened?
![[aetheric-furnace.png#cap#hm-sm\|Aetheric Furncae]]

**Aetheric Furnaces** Aetheric Crystals contain enormous quantities of magical energy, but that energy is inherently chaotic. Conventional Aetheric Furnaces consume these crystals, breaking down their crystalline structure and releasing their stored energy. Only a fraction of that energy can be harnessed for useful purposes. Much of the remainder is lost through unpredictable magical discharges, intense heat, and residual resonance. Despite these inefficiencies, Aetheric Furnaces are relatively straightforward to construct and maintain, making them the most common means of harnessing Aetheric energy throughout the recovering world.

**Aetheric Syphons** Aetheric Syphons are more sophisticated devices designed to extract energy from Aetheric Crystals without immediately destroying their crystalline structure. Through carefully constructed containment enchantments, a Syphon draws energy from its source and channels it into a usable form. However, the chaotic nature of Aetheric energy places strict limitations on how quickly that energy can be extracted. Attempting to draw too much energy overwhelms the containment enchantments, producing unpredictable discharges and potentially catastrophic failures. Even under ideal conditions, an Aetheric Syphon operates at only a fraction of its theoretical capacity. Over time, the crystals are depleted, eventually becoming inert.

Talandra suspected that Quintessence might provide a means of stabilizing the chaotic energy extracted from Aetheric Crystals. She placed the Quintessence into the stabilizing chamber of her experimental Aetheric Syphon and began drawing energy from a standard Aetheric Crystal. The results were immediate.

The usual violent fluctuations disappeared. The crystal's chaotic resonance settled into a perfectly uniform rhythm. 

For the first time, Talandra observed a Syphon extracting energy at a rate and efficiency far beyond anything she had previously achieved. However, the Quintessence was doing more than stabilizing the energy already being extracted. By eliminating the chaotic fluctuations that ordinarily limited the Syphon's operation, it allowed the apparatus to draw energy at a rate far beyond its intended capacity. 

The flow intensified.

The containment enchantments strained. The bronze conduits began glowing white-hot. The regulating rings accelerated until their engraved runes blurred into circles of violet light. Talandra attempted to shut down the apparatus, but the enormous flow of stabilized energy had already overwhelmed its containment enchantments. The resulting magical discharge tore through the workshop, shaking the foundations of Springrun. And the Syphon continued drawing energy. Only the party's intervention prevented—or failed to prevent—the subsequent catastrophic discharge.

> [!aside|right]
> ## Crucial Limitations — Quintessence Consumption
> Quintessence consumption operates on 5 distinct principals.
> 
> | Principal          | Description                                     |
> |-------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------|
> | Finite Energy           | Quintessence contains a limited reserve of stable energy that is gradually consumed when used to regulate Aetheric energy.                                     |
> | Variable consumption    | The greater the amount of Aetheric energy passing through the Quintessence, the faster its stored energy is depleted.                                          |
> | Irreversible exhaustion | Once depleted, Quintessence crumbles into fine, inert dust. Conventional Aetheric technology cannot restore it.                                                |
> | Temporary stabilization | Quintessence stabilizes Aetheric energy only while it remains active. Once exhausted, any energy still being extracted returns to its naturally chaotic state. |
> | Equipment limitations   | Stabilizing the energy does not eliminate the physical and magical limitations of the apparatus channeling it.                                                 |

The experiment creates two distinct dangers.

**First catastrophe — Excessive energy flow:** The Quintessence successfully stabilizes the energy being extracted, allowing the Syphon to draw far more power than its containment enchantments and distribution conduits can accommodate. The resulting overload causes the initial explosion that brings the players to the workshop.

**Second catastrophe — Loss of stabilization:** As the Quintessence rapidly depletes, its stabilizing influence approaches exhaustion. If the Syphon continues operating when the Quintessence is consumed, the enormous volume of energy flowing through the apparatus abruptly returns to its naturally chaotic state. The already damaged containment enchantments cannot withstand the resulting fluctuations, producing a second, potentially devastating discharge.

As Talandra's excitment wanes, read the following:
> [!note]+ Read Aloud
> Talandra looks around the ruined workshop, her expression gradually growing somber. "I should have known better." She runs a hand across the fractured glass of the Syphon. "I was so eager to prove my theory that I never considered what would happen if I was right."
> 
> She turns toward you. "You trusted me with something extraordinary, and I nearly destroyed half the Ember Bank trying to understand it."
> 
> She pauses.
> 
> "I owe you an apology. And, I suspect, considerably more than that."

### Encounter 3: Edrik's dilemma
The events beneath Springrun have left Edrik Hollowmere with a difficult decision. Talandra Bael's discovery has demonstrated that Quintessence could revolutionize Aetheric technology, potentially transforming Springrun from a struggling frontier settlement into a center of magical innovation and industry. However, the discovery also presents considerable risks.

The Deep Wilds Dungeon remains largely unexplored. Its inhabitants are dangerous, its resources poorly understood, and its unusual properties suggest that it operates according to principles unfamiliar to even experienced scholars. More troubling is the possibility that other settlements may discover the Dungeon. Castlemere, in particular, concerns Edrik. Its leadership favors strict control over dangerous resources and territories, and its considerable military strength could allow it to establish authority over the Dungeon's entrance.

Edrik has no evidence that Castlemere knows about the Dungeon. Nevertheless, he recognizes that its discovery is probably only a matter of time, particularly as reports of strange occurrences throughout the Prismatic Canopy continue to spread. Edrik must decide whether Springrun should attempt to secure access to the Dungeon, continue exploring it discreetly, or seek cooperation with other settlements before competing interests emerge. e turns to the party for advice and assistance.

**Edrik's Request**
> [!note]+ Read Aloud
> Edrik Hollowmere listens quietly as Talandra finishes explaining her discovery. His expression remains thoughtful, though his eyes occasionally drift toward the damaged workshop. "If even half of what she's saying is true, then that Dungeon is worth more than every crystal mine in the Canopy."
> 
> He pauses.
> 
> "And we've barely begun to understand what's inside it." He folds his arms, considering his next words. "I don't imagine it'll remain a secret forever. Too many strange things have been happening in the Canopy, and word has a way of traveling."
> 
> His expression darkens slightly.
> 
> "Castlemere worries me. I don't know what they've heard, or whether they've even begun looking into these disturbances. But if they discover that place and recognize its value, I doubt they'll be content to let anyone come and go as they please." He looks toward you. "You've been inside. You've seen things no one else here has. I need to know what you think. Can that place be explored safely? Can its resources be recovered without bringing whatever dangers lie inside back to Springrun?"

He waits for the party to respond before continuing.
> [!note]+ Read Aloud
> "I'd like you to return. Find out what else is there, where this Quintessence comes from, and whether there's any way to secure access to the entrance. I can provide supplies, provisions, and whatever assistance the council can reasonably spare. But I won't ask you to walk blindly into something you believe is beyond your abilities."
> 
> He pauses, his expression growing serious. "Whatever we decide, we need to act before someone else makes the decision for us."

**Edrik's priorities**

|Priority|Objective|
|---|---|
|Primary|Learn more about the Dungeon and recover additional Quintessence if possible.|
|Primary|Determine whether the Dungeon can be explored repeatedly and safely.|
|Secondary|Investigate deeper chambers and the creatures guarding them.|
|Secondary|Determine whether access to the Dungeon entrance can be secured or monitored.|
|Long-term|Establish Springrun's ability to recover and study Dungeon resources without interference.|

Edrik should not demand that the party defeat the green dragon immediately. He understands that they withdrew because the creature represented a serious threat. He would rather they return with useful information than die attempting to claim the Dungeon.

**Edrik's Support**
The council can provide reasonable expedition supplies, including food, medical provisions, replacement equipment, and local assistance. Edrik can also authorize Talandra to examine additional Dungeon materials recovered by the party, with the understanding that the party retains ownership unless a separate arrangement is made. This creates a mutually beneficial relationship rather than making the PCs unpaid agents of Springrun.

#### The Castlemere Messenger
The messenger should arrive shortly after the party's discussion with Edrik, preferably while they are still at Pearl Hall. Crucially, the messenger's inquiry concerns a missing patrol, not a Dungeon investigation. 

Castlemere dispatched soldiers into the Deep Wilds to investigate the same general disturbances that have troubled Springrun: missing travelers, increasingly aggressive wildlife, and reports of unusual magical phenomena. The patrol failed to return. Castlemere has no confirmed information about what happened to them, and the messenger is simply gathering reports from nearby settlements.

> [!note]+ Read Aloud
> Before Edrik can continue, a sharp knock sounds at the chamber door.
> 
> A moment later, one of Pearl Hall's attendants enters. "Councilman, there's a messenger from Castlemere requesting an audience. Says it's official business."
> 
> Edrik's expression tightens slightly. "Castlemere?" He glances toward you before nodding. "Very well. Send them in."
> 
> A uniformed messenger enters, wearing a dark traveling cloak fastened with Castlemere's insignia. Their boots are dusty from the road, but their bearing is formal and disciplined. The messenger offers Edrik a brief, respectful bow. "Councilman Hollowmere. I carry an official inquiry from the Castlemere garrison."
> 
> He produces a folded parchment bearing a wax seal. "A patrol dispatched into the Deep Wilds has failed to return or report its findings. The garrison is requesting information from nearby settlements regarding any sightings of the missing soldiers."
> 
> The messenger pauses. "The patrol was investigating reports of unusual wildlife activity and disturbances within the forest. Their last communication was several days ago, and we've received nothing since." His gaze passes briefly across those gathered in the room. "Have any of your people encountered a Castlemere patrol in the Deep Wilds recently?"

**What the messenger knows**

|Information|Messenger's knowledge|
|---|---|
|Patrol dispatched into the Deep Wilds|Confirmed|
|Patrol investigating regional disturbances|Confirmed|
|Patrol failed to report or return|Confirmed|
|Patrol's last reported general location|Known|
|Existence of the Dungeon|Unknown|
|Patrol entered the Dungeon|Unknown|
|Patrol encountered the PCs|Unknown|
|Patrol was killed|Unknown|
|Bodies hidden inside Dungeon|Unknown|

The messenger has no evidence connecting the missing patrol to the party or to any mysterious structure. This should remain a routine inquiry unless the PCs provide information that changes the situation.

If the players remain silent, Edrik can respond on Springrun's behalf. 
> [!note]+ Read Aloud
> "We've had our own people investigating disturbances in the Canopy, but I haven't received any reports concerning missing Castlemere soldiers."
> 
> He considers the messenger for a moment. "If we learn anything, I'll see that your garrison is informed."

If they acknowledge encountering Castlemere soldiers, the messenger may ask where and when.

If they deny knowledge, the messenger has no reason to challenge their statement without contradictory evidence.

If they provide suspicious or inconsistent answers, the messenger can record the information without immediately becoming hostile.

Edrik should respond based on what he knows. Unless the party has told him about the patrol, he has no reason to associate the missing soldiers with the Dungeon.

#### After the Messenger Departs
> [!note]+ Read Aloud
> Edrik watches as the messenger departs, waiting until the doors of Pearl Hall have closed before speaking again. "Well. That's troubling."
> 
> He returns to the table, studying the maps spread across its surface. "First our hunters and caravans, and now Castlemere's soldiers. Whatever's happening in those woods, it doesn't seem to care whose banners people march beneath." He looks toward you. "And if Castlemere starts sending larger patrols to search for their missing people, they'll be exploring more of the Deep Wilds than ever before."
> 
> His finger settles on the portion of the map marking the unexplored interior of the forest. "I don't know what they'll find out there. But I suspect we have considerably less time than I thought."

### Encounter 4: Footprints in the Deep Wilds
As the party returns to the Deep Wilds Dungeon, they begin noticing signs that the wilderness is no longer quite as isolated as it was during their first expedition. Fresh campsites, marked trails, and discarded equipment suggest that other explorers have begun venturing beyond the established routes of the Prismatic Canopy. Some appear to be independent adventurers or prospectors, while others may be scouts investigating the increasingly unusual activity throughout the region.

Not all these expeditions are necessarily searching for the Dungeon. Rumors of disappearing travelers, unusual crystal formations, and increasingly aggressive wildlife have attracted a variety of interested parties. The party should gradually recognize that the Deep Wilds are becoming more active, but they should not yet know who is exploring the region, what those explorers have discovered, or whether any of them have located the Dungeon.

This encounter consists of four short scenes. Three provide evidence of increased activity, while the fourth offers an optional combat or social encounter.

#### Mini-Encounter 4A — The Abandoned Camp
> [!note]+ Read Aloud
> The forest opens into a small clearing beside a shallow stream. The remains of a campsite lie beneath the broad leaves of a towering tree. A stone-lined fire pit contains the remnants of a recently extinguished fire. Several flattened patches of grass suggest that bedrolls or tents once occupied the clearing. A short length of rope hangs from a nearby branch, and a few scraps of discarded cloth lie among the roots. Whoever camped here has already departed, but the site shows little sign of having been abandoned for long.

**Investigation**

| Check      | DC  | Discovery                                                                                                                                                                                                                                                                   |
| ---------- | --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Survival   | 18  | Tracks indicate four or five humanoids camped here within the last two days.                                                                                                                                                                                                |
| Survival   | 20  | The group continued deeper into the wilderness rather than returning toward established trails.                                                                                                                                                                             |
| Perception | 20  | A small brass clasp bearing a stylized mountain and crossed picks lies beneath the grass.                                                                                                                                                                                   |
| Society    | 18  | The brass clasp bears the insignia of the **Ironvein Prospecting Company**, a frontier mining concern headquartered in Springrun. The company has recently expanded its exploration efforts into the Deep Wilds, seeking previously undiscovered Aetheric Crystal deposits. | 

The campsite belonged to a small prospecting expedition known as the [[Ironvein Prospecting Company]]. They were investigating reports of unusual crystal deposits. The prospectors have no confirmed knowledge of the Dungeon. They are searching for potentially valuable Aetheric Crystals.

#### Mini-Encounter 4B — The Marked Trees
> [!note]+ Read Aloud
> As you continue deeper into the forest, you notice a series of shallow cuts carved into the bark of several trees. Each mark consists of two short diagonal lines crossed by a third, longer stroke. The cuts are fresh enough that pale sap still clings to their edges. Whatever their purpose, the marks appear at regular intervals along the trail ahead.

A successful [[Skills#Survival|Survival]] DC 18 check identifies the markings as a simple trail-navigation system, likely intended to help an expedition retrace its route.

A successful [[Skills#Perception|Perception]] DC 20 check reveals that several marks have been made from different directions, suggesting the explorers occasionally doubled back or changed their route.

The markings eventually diverge from the party's intended path, leading toward an area of dense undergrowth. If the party follows them, they discover that the marks end at a small ravine where the explorers apparently turned back. A broken walking staff and several disturbed patches of earth suggest the group encountered difficult terrain. There is no evidence that these explorers found the Dungeon.

#### Mini-Encounter 4C — Supplies on the Trail
> [!note]+ Read Aloud
> Near a narrow stretch of trail, something catches your eye beneath a tangle of roots. A leather satchel lies partially concealed beneath fallen leaves. Its shoulder strap has torn free, and several small objects have spilled into the surrounding undergrowth. The satchel appears to have been dropped recently.

**Contents**
The satchel contains a few mundane supplies, including dried rations, a small waterskin, and a bundle of charcoal sketches. Most of the sketches depict unusual crystal formations, strange fungal growths, and unfamiliar animal tracks. One page contains a rough drawing of a crystal-encrusted tree accompanied by a handwritten note:

> "Resonance stronger farther inland. Similar deposits reported beyond the eastern ridge. Worth investigating."

The sketches belong to an independent researcher studying the unusual magical phenomena throughout the Deep Wilds. The researcher has not discovered the Dungeon. The notes simply demonstrate that others are beginning to recognize patterns in the region's disturbances.

#### Mini-Encounter 4D — The Cornered Prospectors
**Encounter Difficulty:** low (60 XP) **Level** 5

Three independent prospectors have ventured into the Deep Wilds searching for Aetheric Crystal deposits. While investigating a rocky outcropping, they disturbed a territorial creature and retreated into a narrow ravine. The party encounters them as the creature begins approaching their position.

> [!note]+ Read Aloud
> The sound of raised voices carries through the trees ahead. "I told you we should've turned back!"
> 
> "Keep your voice down! You'll bring it right to us!"
> 
> As you approach, the forest opens onto a narrow ravine bordered by moss-covered stone.  Three travelers huddle near a rocky ledge, their packs scattered across the ground. One clutches a mining pick, while another holds a shortbow with an arrow already nocked. All three are staring toward the dense vegetation on the opposite side of the ravine. Something large moves through the undergrowth. A low, guttural growl follows.
> 
> One of the travelers notices you and urgently waves. "You there! Help us, would you? There's something lurking about the trees!"

At the start of the encounter, place the following foes on the map: 
 - 1: [[3-Rules/Bestiaries/Monster Core/J/Jungle Drake|Jungle Drake]]

```encounter
name: Cornered Prospectors
party: The Shattering
creatures:
  - 1: [[Jungle Drake, Canopy Drake]]
```

##### Tactics
A territorial predator drawn toward the noise and disturbance created by the prospectors. It has no connection to the Dungeon and is not behaving unusually. The drake should not automatically fight to the death. It may withdraw if badly injured, driven away, or distracted with an easier meal. 

##### Talking with the prospectors
If the party helps them, the prospectors are grateful and willing to share what they know. They are independent operators hoping to locate previously undiscovered crystal deposits. They can reveal:
- Several groups have recently begun exploring deeper into the Prismatic Canopy.
- Rumors of unusual crystal formations have attracted prospectors and researchers.
- Castlemere has been sending patrols into the wilderness, although the prospectors don't know their objectives.
- The prospectors have heard stories of strange lights and unusual sounds deeper in the forest, but have found nothing they consider particularly extraordinary.

They have never seen the Dungeon and have no reason to suspect its existence.

#### Encounter conclusion
As the party approaches the familiar clearing containing the Dungeon entrance, the surrounding wilderness becomes quieter. The crystalline formations remain, pointing toward the stone doors as they did during the party's previous visit. For now, there is no obvious evidence that anyone else has reached the entrance.

> [!note]+ Read Aloud
> The familiar clearing eventually emerges through the dense vegetation. Crystalline formations protrude from the surrounding earth, their jagged points angled toward the ancient stone doors at the center. The clearing appears much as you remember it.
> 
> Yet after everything you've seen along the journey, the isolation of this place feels strangely temporary. Somewhere beyond the trees, others are searching the wilderness. And sooner or later, someone else is bound to discover what you've already found.

> [!warning]
> **Advance players to 6th level!**

## Chapter 3: Return to the Dungeon
**Chapter 3 takes place back in the Deep Wilds Dungeon.  Refer to the Confluence System vault for more information.**

Upon reentering the Dungeon, the PCs discover that previously cleared areas have returned to their original condition. Creatures they defeated have reappeared. Harvested resources have regenerated. Damaged vegetation and environmental features have repaired themselves. However, items the party deliberately left behind may still be present, depending on their nature and location. Foreign corpses and other organic remains left within the Dungeon are gradually broken down and absorbed into its environment. Living visitors are not automatically incorporated into the Dungeon's regenerative processes. Equipment and other manufactured objects generally remain where they were left unless the Dungeon identifies them as useful to its internal functions, in which case they may be absorbed or designated as Dungeon equipment.

While exploring a previously visited area, the PCs encounter something that doesn't match their earlier observations. Possibilities include creatures displaying new coordinated behaviors, or a previously passive environmental feature becoming defensive. 

The change should be subtle enough that the players initially wonder whether they simply overlooked something during their first visit. One particularly effective approach would be to have the Dungeon's Fungus, Hunt, and Growth attunements begin interacting in unexpected ways. For example, fungal growth might spread across a passage shortly after the party uses it, while nearby predators appear to anticipate where the PCs will emerge.

**Meanwhile Outside the Dungeon...**
Springrun begins organizing a small research and recovery effort. Edrik prefers experienced explorers over large armed expeditions, while Talandra requests additional samples.

Castlemere continues searching for its missing soldiers. Its patrols may eventually discover the Dungeon independently, but this should occur through exploration or credible information rather than an automatic revelation.

By the chapter's conclusion, the party should understand that the Dungeon regenerates and that its resources are potentially renewable. They should not yet understand why its behavior is changing.

## Chapter 4 — A Resource Worth Fighting For
### Encounter 1 — The First Independent Expedition
As the PCs emerge from the Deep Wilds Dungeon following their second expedition, they discover that they are no longer alone. A small group of independent adventurers has established a temporary camp approximately 200–300 feet from the Dungeon entrance, beyond the immediate clearing. They deliberately avoided camping directly beside the stone doors because they do not yet understand whether the Dungeon poses dangers outside its threshold. Unlike the PCs, these adventurers have no relationship with Springrun's council and have no particular interest in investigating the strange phenomena affecting the region. They are here for profit.

The expedition is led by **Maren Voss**, an experienced adventurer who recently learned of the Dungeon's existence through a combination of frontier rumors and firsthand exploration. Her companions are capable adventurers. Maren and her companions have located the entrance but have not yet entered the Dungeon. They have been observing it, studying its markings, and preparing for an initial expedition.

Their discovery is independent of Springrun and Castlemere. They do not know about Talandra's experiment, the missing Castlemere patrol, or the party's previous expeditions.

> [!note]+ Read Aloud
> The familiar glow of the Dungeon's threshold fades behind you as you step back into the humid air of the Deep Wilds.
> 
> For a moment, the clearing seems much as you left it. The jagged crystalline formations still point toward the ancient stone doors, and the dense forest presses against the edges of the open ground. Then you notice something new. 
> 
> Near the far side of the clearing, a narrow trail has been cut through the undergrowth. Several branches have been pushed aside, and fresh bootprints disturb the soft earth. Somewhere beyond the trees, you hear voices. A moment later, a woman in weathered traveling leathers emerges from the vegetation. A sword hangs at her hip, and a small metallic insignia is fastened to her cloak. She stops when she sees you, her eyes briefly shifting toward the Dungeon entrance behind you.
> 
> A slow smile spreads across her face. "Well, now. That answers one question." She folds her arms.  "I was beginning to wonder whether anyone had actually been inside that thing."
> 
> Her gaze returns to you. "Maren Voss." Gestures toward the forest behind her. "My companions and I were hoping to have a look around. Seems we've arrived a little late to be the first."

Allow the PCs to respond before continuing. Maren should be interested in what they discovered, but she shouldn't immediately demand information or attempt to prevent them from leaving.

#### **The Independent Adventurers**

| NPC              | Role                         | Personality                                                 |
| ---------------- | ---------------------------- | ----------------------------------------------------------- |
| **Maren Voss**   | Expedition leader            | Pragmatic, confident, commercially minded                   | 
| **Darric Holt**  | Warrior / Guard              | Cautious, protective, suspicious of strangers               |
| **Selka Renn**   | Scout / Tracker              | Observant, curious, somewhat irreverent                     |
| **Ilyan Thorne** | Scholar / Essence researcher | Enthusiastic, inquisitive, easily distracted by discoveries |

Maren is the primary voice during the encounter. The others can contribute when their specialties become relevant.

> [!info] 
> **Maren Voss**
> Maren is a veteran frontier adventurer who has spent years exploring dangerous ruins, abandoned settlements, and areas affected by the Shattering. She has heard stories of Dungeons before, although she has never personally entered one. She recognizes that Dungeon resources could be extraordinarily valuable and believes that independent Seekers have as much right to explore them as any settlement or government. Maren is not inherently dishonest or malicious. She is simply unwilling to surrender a potentially lucrative discovery because another group arrived first.
> 
> **Motivation:** Establish a profitable operation recovering Dungeon resources.
> **Attitude toward the PCs:** Initially neutral and curious. She would prefer cooperation over confrontation but will resist attempts to intimidate or exclude her expedition.

The central tension is not whether the Seekers are hostile. It is whether the PCs are willing to share access to something that Springrun increasingly considers strategically important. Maren has no reason to believe the Dungeon belongs to Springrun, Castlemere, or anyone else. From her perspective, it is an unexplored location in the wilderness, and she has every right to investigate it. Maren's group discovered the entrance by following reports of unusual crystal formations and investigating the surrounding forest. They have not been told its location by anyone associated with Springrun. 

Maren's expedition has three immediate objectives. 
**1. Enter the Dungeon** They intend to make an initial expedition within the next day, once they've completed their preparations.
**2. Recover valuable resources** They are particularly interested in magical of any kind although their understanding of these things is limited.
**3. Establish a reliable supply route** If the Dungeon proves profitable, Maren hopes to arrange transportation of recovered materials to nearby settlements.

She has no immediate plans to claim the entrance permanently. However, that could change if the Dungeon's economic value becomes apparent.

#### **What Maren Knows**

| Information                                   | Maren's knowledge                                          |
| --------------------------------------------- | ---------------------------------------------------------- |
| A Dungeon exists in the Deep Wilds            | Confirmed through discovery                                |
| The Dungeon entrance is functional            | Suspected; confirmed when PCs emerge                       |
| The Dungeon contains valuable resources       | Strongly suspected                                         |
| Dungeon creatures and environments regenerate | Unknown                                                    |
| Quintessence can stabilize Aetheric energy    | Unknown                                                    |
| Springrun is researching Dungeon materials    | Unknown                                                    |
| Castlemere soldiers disappeared nearby        | Has heard rumors of missing soldiers, but knows no details |
| PCs have explored the Dungeon before          | Suspected from their emergence                             |

**If the PCs are friendly**, Maren proposes sharing information. She might offer to exchange details of her group's discoveries in the Deep Wilds for information about the Dungeon's hazards. She is particularly interested in whether the Dungeon contains recoverable magical equipment, valuable minerals, or unusual creatures. If the party warns her about the dangers, she takes the warning seriously without abandoning her plans.

> [!note]+ Read Aloud
> "Dangerous, is it? I'd have been disappointed if it wasn't."
> 
> She glances toward the stone doors. "Still, I'd rather know what we're walking into. Information's worth something out here."

A successful Diplomacy DC 20 check could persuade Maren to share her plans, agree to a temporary arrangement, or offer information about other Seeker activity in the region.

**If the PCs assert that the Dungeon belongs to Springrun**, Maren questions that authority.

> [!note]+ Read Aloud
> "Springrun? That's a fair distance from here." 
> 
> She looks around the clearing. "I don't see a garrison, a charter, or anyone holding this ground."
> 
> Her expression hardens slightly "You found it first. I'll give you that. But finding something doesn't make it yours."

Maren will not immediately fight over the entrance. However, she also won't agree to abandon the expedition simply because the party demands it. The PCs might persuade her to delay entry, establish mutually acceptable terms, or warn her about specific hazards.

**If the party threatens the group**, Maren attempts to de-escalate. She recognizes that fighting another adventuring party immediately outside an unknown Dungeon would be foolish. If the PCs attack, the Seekers defend themselves and attempt to withdraw if the fight turns against them. 

> [!note]+ Read Aloud
> "Easy. We're not here to fight you."
> 
> She rests one hand near her sword without drawing it. "There's plenty of wilderness out here. No reason we can't settle this like sensible people."

After the PCs leave, Maren's group attempts its first Dungeon expedition unless the players have persuaded or prevented them from doing so. Their success or failure can become a future development. They might return with valuable resources, suffer casualties, or discover that previously cleared areas have regenerated. Their experience could also influence how other independent adventurers approach the Dungeon. The result can be determined when the party next encounters them or learns news of their activities.

## Chapter 4 — The Gathering Storm
Following their latest expedition into the Deep Wilds Dungeon, the PCs return to Springrun to report their discoveries to Edrik Hollowmere. During their absence, the settlement has begun responding to the implications of Talandra Bael's experiment. The council has authorized limited preparations for future expeditions, and Talandra has resumed studying the unusual materials recovered from the Dungeon.

Meanwhile, reports of increased activity throughout the Deep Wilds have begun reaching Springrun. Independent prospectors and adventurers are venturing farther into the wilderness, drawn by rumors of valuable crystals, strange magical phenomena, and unexplored ruins. Castlemere has also increased its patrols while searching for the soldiers who disappeared during an earlier expedition. 

Although Castlemere has not confirmed the Dungeon's existence, its military leadership has begun asserting broader authority over travel and exploration in the region, citing the need to protect travelers and investigate the growing disturbances. These developments have placed Edrik in an increasingly difficult position. He wants to protect Springrun's interests without provoking a confrontation with Castlemere, but he also recognizes that the Dungeon cannot remain an exclusive discovery indefinitely. Complicating matters further, an independent expedition has failed to return from the Deep Wilds.

### **Scene 1 — Returning to Springrun**
The PCs return to a settlement that has begun recovering from the damage caused by Talandra's experiment. Repairs are underway around the Ember Bank, and rumors of the explosion continue circulating among the townsfolk.

> [!note]+ Read Aloud
> The familiar rooftops of Springrun eventually emerge beyond the trees, the sounds of the frontier settlement carrying across the road.
> 
> At first glance, little appears to have changed since your departure. Merchants tend their stalls, travelers move between the buildings, and the familiar smell of woodsmoke hangs in the afternoon air. But along the Ember Bank, scaffolding now surrounds several damaged structures. Workers haul stone and timber toward the buildings above Talandra Bael's workshop, while a small crowd watches a team of laborers struggle to reposition a heavy bronze conduit.
> 
> Elsewhere, notices have been posted outside the Shattered Hearth Inn and near the entrance to Pearl Hall. Several concern missing travelers and warnings about dangerous conditions in the Deep Wilds.
> 
> Springrun continues about its business, but there is a growing sense that something is changing along the frontier.

The PCs can visit Talandra, resupply, gather rumors, or proceed directly to Pearl Hall.

### **Scene 2 — Edrik's Council**
When the PCs report to Edrik, he is particularly interested in what they learned about the Dungeon's regenerative properties. The fact that creatures, resources, and environmental features return after being depleted has enormous implications. It suggests that the Dungeon may provide a renewable supply of materials that are otherwise scarce or difficult to obtain. Edrik also wants to know whether the party encountered other explorers. If they mention Maren Voss, he recognizes that the Dungeon's discovery is beginning to spread beyond Springrun's immediate control.

> [!note]+ Read Aloud
> Edrik Hollowmere listens carefully as you recount your latest expedition, occasionally interrupting to ask a question or clarify a detail. When you describe the Dungeon restoring creatures and resources that had previously been destroyed or harvested, he leans forward.
> 
> "You're telling me the resources return? Not merely that more can be found deeper inside, but that what you've already taken is somehow replaced?"
> 
> He sits back slowly, considering the implications. "Then this may be worth considerably more than we first imagined."
> 
> His expression grows thoughtful. "But it also raises questions. If the Dungeon can replace what we take, where does that energy come from? And are there limits to what it can restore?" He pauses. "Talandra will want to hear every detail. I've already had her asking whether we can recover more Quintessence."
> 
> He folds his hands on the table. "Unfortunately, there's something else we need to discuss."

This provides a natural transition into the political developments.

**Conflicting Claims**
Castlemere has issued a formal notice concerning travel into the Deep Wilds which, notably, does not mention the Dungeon.

Instead, Castlemere claims that the disappearance of its soldiers, combined with reports of dangerous wildlife and unexplained magical phenomena, justifies increased patrols and temporary restrictions on travel through certain parts of the region. Its officers have begun questioning travelers and asking expedition leaders to report their intended routes.

Some patrols have also attempted to turn back independent prospectors, citing the danger of entering areas under investigation. Castlemere considers these measures necessary to maintain order and protect travelers. 

Springrun views them as an attempt to extend Castlemere's authority into territory where its jurisdiction is disputed.

> [!note]+ Read Aloud
> Edrik reaches for a folded parchment resting beside the maps on his desk. "This arrived from Castlemere two days ago."
> 
> He unfolds the document and slides it across the table. "Their garrison has declared portions of the Deep Wilds an active investigation area. They're increasing patrols, questioning travelers, and advising expeditions to remain on established routes."
> 
> He taps the parchment with one finger. "Advising, they call it. But I've already had two merchants complain that Castlemere soldiers turned them back from trails they've used for years."
> 
> He shakes his head. "I don't object to them searching for their missing soldiers. I'd expect no less if they were ours."
> 
> His expression hardens. "But the Deep Wilds don't belong to Castlemere. And I'm not about to let their garrison decide who may travel through the Canopy."
> 
> He looks toward you. "For now, I've lodged a formal objection. I'd rather settle this with words than soldiers. But if they keep pushing, I suspect we'll have a much larger problem on our hands."

Edrik may ask whether the party has encountered Castlemere patrols during their travels. This question should be presented naturally, particularly if the party has already mentioned Maren Voss or other explorers. If the PCs conceal their earlier confrontation with the missing soldiers, Edrik remains unaware of their involvement. If they reveal what happened, the political situation becomes considerably more complicated. 

## **Scene 4 — The Decision**

By the end of this chapter, the PCs should have several reasons to return to the Dungeon.

Edrik wants more information about its regenerative properties and valuable resources.

Talandra wants additional Quintessence and samples for her research.

Castlemere is increasing its presence throughout the Deep Wilds.

And Maren Voss is asking the party to help recover her missing companions.

These motivations reinforce one another without requiring the PCs to accept every objective.

### **Edrik's closing request**

> Edrik listens quietly as you explain what Maren told you.
> 
> "If those people are still alive, we should do what we can to bring them home."
> 
> He pauses.
> 
> "But I won't pretend that's the only reason I'm asking you to return."
> 
> He looks toward the maps spread across his desk.
> 
> "We need to understand that Dungeon. Not simply what we can take from it, but what happens when people go inside."
> 
> His expression becomes serious.
> 
> "Because whether we like it or not, more people are going to find their way there."
> 
> He looks back at you.
> 
> "And if we don't understand what we're dealing with, I fear we're going to lose more than a few explorers."

## **GM guidance — Keep the chapter responsive**

I would make the chapter's developments dependent on the party's previous decisions.

|Previous party action|Adjustment|
|---|---|
|Friendly with Maren|She approaches them directly for help.|
|Neutral toward Maren|Edrik introduces her request.|
|Threatened Maren|She reluctantly seeks help through Edrik or another intermediary.|
|Prevented her expedition from entering|Another independent group can become the missing expedition instead.|
|Told Edrik about the Castlemere soldiers|He must now consider the political consequences of their deaths.|
|Concealed the soldiers' deaths|Edrik continues treating Castlemere's search as a legitimate but potentially overreaching investigation.|

I would also avoid making Maren's expedition disappear immediately if the PCs spent very little time inside the Dungeon. The disappearance should occur only after enough time has passed for her group to attempt a meaningful expedition.

## **Chapter conclusion**

This chapter accomplishes three important things.

First, it advances Springrun's growing interest in the Dungeon and establishes Edrik's increasingly difficult position.

Second, it introduces Castlemere's territorial ambitions without prematurely revealing that its leadership knows about the Dungeon.

Third, it transforms the Dungeon's changing behavior from an interesting mystery into a danger affecting other explorers.

**The party now has a compelling reason to return to the Dungeon, while the political situation outside continues developing independently of their actions.**

One consideration I'd preserve for the next chapter: Maren's description of a passage changing should remain an eyewitness account, not proof that the Dungeon has physically rearranged itself. The players should have an opportunity to investigate and determine whether the passage truly changed, was obscured by regeneration, or was affected by some other mechanism.























### Encounter 10 — The Attempt to Control the Dungeon

A faction attempts to impose permanent control over part of the Dungeon.

I would make Castlemere the strongest candidate for this event, although the exact faction can depend on how the political conflict develops.

The expedition might attempt to establish a fortified position near the entrance, construct a magical containment apparatus, or install a permanent anchoring device intended to prevent the Dungeon from changing.

Initially, the effort appears successful.

Then something goes wrong.

The Dungeon's environment begins responding to the intrusion. Vegetation spreads over fortifications. Crystal growths interfere with containment runes. Creatures coordinate attacks against the installation.

Most troubling, the Dungeon appears to focus its response on the apparatus rather than attacking indiscriminately.

The players may be asked to help evacuate survivors or prevent the failed containment device from causing further damage.

Purpose: Provide the first strong indication that the Dungeon responds differently to attempts at permanent interference.

### Chapter 3 developments

By the end of Chapter 3, several groups have experienced the Dungeon's regenerative behavior, and attempts to exploit its resources have become increasingly organized.

The PCs should have evidence that the Dungeon is changing, but several explanations remain possible.

Perhaps the Dungeon is becoming unstable. Perhaps its internal ecology is being disrupted. Perhaps the Shattering's lingering energy is causing unpredictable effects.

The players should not yet know that the changes represent a defensive response.












# Act II — The Dungeon Awakens

Central Theme: Discovery becomes exploitation, and exploitation provokes consequences.

Act II should begin with the aftermath of Talandra Bael's experiment and end with the realization that the Deep Wilds Dungeon is not simply a renewable source of magical resources. It is a responsive environment whose behavior changes as outside interference increases.

The central progression should be:

Discovery → Competition → Exploitation → Escalation → Revelation

Importantly, the Dungeon should not suddenly become hostile because the PCs entered it. Its changing behavior should emerge gradually as more expeditions arrive, resources are harvested, creatures are defeated, and competing groups attempt to impose control over something they do not understand.

## Chapter 5 — The Dungeon Remembers

Primary Objective: Connect the Dungeon's internal changes to its growing interaction with the surrounding Deep Wilds.

This chapter delivers the Act II revelation.

The critical distinction is that the Dungeon's behavior should no longer appear random.

Its changes should form an identifiable pattern.

### Encounter 11 — The Wilds Respond

The PCs encounter unusual activity in the forest surrounding the Dungeon.

Previously isolated manifestations of resonance become more frequent near heavily traveled routes. Fungal growth spreads along abandoned expedition trails. Wildlife exhibits coordinated territorial behavior around locations where Dungeon materials have been stored or where magical containment devices have been installed.

The manifestations should be connected to the Dungeon's established Fungus, Hunt, and Growth attunements.

This makes the Dungeon's influence recognizable without requiring it to create entirely new phenomena.

Purpose: Establish that changes within the Dungeon are beginning to affect the world outside its threshold.

### Encounter 12 — Patterns in the Changes

Through exploration, recovered expedition journals, and observations of previously visited areas, the party begins identifying correlations.

The Dungeon's responses are not uniform.

Ordinary exploration and limited resource harvesting cause predictable regeneration. More intensive harvesting produces stronger localized changes. Attempts to anchor passages, prevent regeneration, or permanently occupy areas provoke increasingly aggressive responses.

Most significantly, the Dungeon appears to adapt its defenses to the methods used against it.

Repeatedly defeating a particular creature may result in different encounters appearing along that route. Blocking one passage may cause another to open. Establishing a permanent camp may attract environmental hazards that specifically undermine the installation.

Purpose: Give the players enough evidence to form the hypothesis that the Dungeon is reacting to outside interference.

### Encounter 13 — The Resonance Breach

A major disturbance occurs near the Dungeon entrance.

Resonant energy escapes into the surrounding Deep Wilds, causing accelerated crystal growth, environmental distortions, and unusually coordinated wildlife activity.

The disturbance threatens an expedition, a temporary camp, or an established route through the forest.

The PCs must contain the immediate danger while investigating its source.

This should be a significant encounter, potentially involving combat, a complex hazard, or a Victory Point challenge.

The important discovery is that the disturbance coincides with an especially aggressive attempt to control or exploit the Dungeon.

Purpose: Demonstrate that the Dungeon's defensive response can create dangers outside its boundaries.

### Encounter 14 — The Dungeon's Response

The act concludes when the PCs discover compelling evidence that the Dungeon is responding to the growing number and intensity of incursions.

I would deliver this through a combination of environmental evidence and the Shard of the Star-Eater carried by Xavious.

The Shard has already demonstrated an unusual connection to the Dungeon's systems. This gives us an established mechanism for communicating information without introducing a new character or exposition device.

Deep within the Dungeon, the PCs encounter a sudden change in the environment.

Previously stable runes begin shifting. Crystal growths illuminate in sequence. The air fills with a low resonance unlike anything they have heard before.

The Shard responds.

ACT II FINAL REVELATION — READ ALOUD

> The familiar resonance of the Dungeon begins to change.
> 
> At first, it is little more than a vibration beneath your feet. Then the crystals embedded in the surrounding walls begin to glow, their light spreading outward in branching patterns.
> 
> The patterns converge, separate, and converge again.
> 
> For a moment, they resemble the passages of the Dungeon itself.
> 
> Then new patterns appear.
> 
> Some remain steady. Others pulse violently, their light spreading beyond the boundaries of the original formation.
> 
> The Shard within Xavious's chest grows warm.
> 
> A fragmented voice echoes within his thoughts.
> 
> "...external intrusion..."
> 
> "...resource extraction... increasing..."
> 
> "...structural interference detected..."
> 
> The crystalline patterns shift again. Several passages darken while others flare with sudden intensity.
> 
> "...adaptive response... initiated..."
> 
> A deep tremor passes through the chamber.
> 
> "...boundary integrity... compromised..."
> 
> The voice falls silent for a moment.
> 
> Then, almost too faint to hear:
> 
> "...defensive protocols... escalating..."
> 
> The crystals slowly fade.
> 
> But the resonance beneath your feet does not stop.

The party now has evidence that the Dungeon's changes are not merely random instability.

They are responses to intrusion.

## Preserving the established Dungeon ecology

There is one important piece of existing lore that I would protect.

We've previously established that regular Dungeon delving can reduce the amount of excess resonance escaping into the surrounding wilderness because the Dungeon must expend energy regenerating defeated creatures, harvested resources, and damaged environments.

I wouldn't discard that principle.

Instead, I suggest distinguishing between ordinary Dungeon activity and attempts to fundamentally interfere with its operation.

|Activity|Dungeon response|
|---|---|
|Limited exploration|Normal regeneration and maintenance|
|Defeating creatures|Energy diverted toward restoring inhabitants|
|Harvesting resources|Energy diverted toward resource regeneration|
|Repeated, intensive harvesting|Increased regenerative demands and localized defensive adaptation|
|Establishing permanent control|Strong defensive response against interference|
|Attempting to anchor or suppress Dungeon functions|Escalating defensive behavior and risk of boundary instability|

This creates an important distinction: delving into the Dungeon is not inherently harmful, but attempts to dominate or fundamentally alter its operation can provoke increasingly dangerous responses.

It also leaves room for a more complex discovery in Act III. The Dungeon's defensive systems might be functioning as intended, but the damage they cause outside its boundaries could be an unintended consequence.

That would make the Dungeon neither inherently benevolent nor malicious.

It is doing what it was designed to do.

The unanswered question is what that purpose actually is.

## Act II pacing

I would not require every encounter to occur in a fixed order. The chapter structure establishes narrative progression, but the timing should respond to the players' decisions.

|Chapter|Encounters|Primary development|
|---|---|---|
|1 — The Price of Discovery|1–3|Quintessence breakthrough and political implications|
|2 — The Race for the Threshold|4–6|Regeneration and first anomalies|
|3 — A Resource Worth Fighting For|7–10|Competition, exploitation, and failed control|
|4 — The Dungeon Remembers|11–14|Defensive adaptation and escalating resonance|

This gives Act II fourteen major story encounters, including the three already developed, while leaving room for the existing Dungeon's combat encounters, resource gathering, exploration, and other activities.

The PCs should remain free to explore the Dungeon on their own terms. We can use the major encounters as milestones triggered by discoveries, faction activity, or elapsed time rather than forcing them into a linear sequence.

## The question driving Act III

I would end the Act II overview with the following:

> The act concludes with a revelation that fundamentally reframes the campaign.
> 
> Rather than merely discovering that the Dungeon regenerates, the party uncovers evidence that it is reacting to the growing number and intensity of incursions. Its changing passages, increasingly coordinated inhabitants, and unusual environmental phenomena are not simply symptoms of instability. They are manifestations of an adaptive defensive response.
> 
> This raises a troubling possibility: the instability threatening the Deep Wilds is no longer solely the lingering aftermath of the Shattering. Humanity's attempts to exploit or dominate the Dungeon may be pushing it into a defensive state, one that increasingly spills beyond its threshold.
> 
> The question driving Act III becomes clear: Can the Dungeon's extraordinary resources be harnessed without provoking the very catastrophe everyone hopes to prevent—or must the party find a way to end the Dungeon's influence altogether?

This gives Act III a meaningful conflict between coexistence, control, and destruction, with Springrun, Castlemere, and the PCs potentially favoring very different solutions.

It also preserves the Dungeon Seed as an eventual option without prematurely presenting its removal as the only correct solution.

