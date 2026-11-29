---
obsidianUIMode: preview  
noteType: pf2eMonster  
aliases: "Advanced Wind Warrior"  
tags:
- pf2e/creature/type/elemental
- pf2e/creature/level/10  
statblock: inline  
name: "Salamander Noble"  
level: 10
---

```statblock
layout: Basic Pathfinder 2e Layout
source: "Homebrew"
name: "Salamander Noble"
token: "salamander.png"
level: "Creature 10"
rare_03: "Uncommon"
size: "Large"
trait_04: "Elemental"
trait_05: "Fire"
modifier: 19
perception:
  - name: "Perception"
    desc: "Perception +19; __darkvision__;"
languages: "Common, Pyric; "
skills:
  - name: "Skills"
    desc: "__Acrobatics__: +18; __Athletics__: +23; __Crafting__: +19; __Intimidation__: +19; "
abilityMods: [7, 3, 5, 0, 3, 2]

abilities_top:
  - name: Items
    desc: "+1 Striking Spear"

abilities_mid:
  - name: Heated Body
    desc: "(fire) A creature that touches the salamander or hits it with an unarmed melee Strike or a melee weapon Strike while adjacent to it takes 2d6 fire damage. A creature can take this damage only once per turn."
  - name: Reactive Strike
    desc: "`pf2:r`"

abilities_bot:
  - name: Heated Weapons
    desc: "(fire) Metal weapons wielded by the salamander deal an additional 2d6 fire damage. This damage is already included in its spear Strikes."
  - name: Spear and Coil
    desc: "`pf2:2` The salamander makes one spear Strike and one tail Strike in either order. Both Strikes count toward its multiple attack penalty, but the penalty doesn't increase until after both Strikes have been made."
  - name: Grab
    desc: "`pf2:1` The salamander uses the standard Grab ability. It can hold only one creature with its tail at a time and can't make tail Strikes against other creatures while holding a creature."
  - name: Constrict
    desc: "`pf2:1` (2d8+5) 2d8+5 bludgeoning plus (2d6) 2d6 fire, DC 29 basic Fortitude save."
  - name: Searing Coils
    desc: "(fire) A creature that begins its turn grabbed or restrained by the salamander's tail takes (2d6) 2d6 fire damage."

speed: 25 feet

armorclass:
  - name: AC
    desc: "29; __Fort__ +22, __Ref__ +19, __Will__ +16"

health:
  - name: HP
    desc: "175; __Immunities__ bleed, fire, paralyzed, poison, sleep; __Weaknesses__ cold 10"

attacks:
  - name: "Melee"
    desc: "`pf2:1` Spear +23 (magical, reach 10 feet)\n__Damage__ (2d8+12) 2d8+12 piercing plus (2d6) 2d6 fire"
  - name: "Melee."
    desc: "`pf2:1` Tail +23 (reach 10 feet)\n__Damage__ (2d8+10) 2d8+10 bludgeoning plus (2d6) 2d6 fire and Grab"
  - name: "Ranged "
    desc: "`pf2:1` Spear +19 (magical, thrown 20 feet)\n__Damage__ (2d6+12) 2d6+12 piercing plus (2d6) 2d6 fire"

sourcebook: "Homebrew"
```
