---
#========================================================#
#                     CORE PROPERTIES                    #
#========================================================#
cssclasses: 
- pf2e-items 
- h-line 
- pf2e-item-base
notetype: pf2e-item
name: "mindrender-baton"
aliases: "Mindrender Baton"
source: "Pathfinder Kingmaker"
pg: "586"
rarity: "rare"
trait01: "tech"
trait02: "thrown 10 ft."
trait03: ""
trait04: ""
trait05: ""
trait06: ""
trait07: ""
trait08: ""
image: zz-Attachments/assets/imageplaceholder.png
level: 15
weight: 1
group: "Club"
value: "6500"
subvalue: "gp"
invest:
usage: "held in one hand "
license: "ORC"
identify:
description: "This short, green, metal baton uses potent transmissions along brainwave frequencies to control the minds of nearby creatures. This Numerian item's effects are high-tech in nature, not magical.\n\nA mindrender baton's power is provided via a battery, but King Irovetti has used his supply of them over the years. Whether or not you want to allow the PCs to discover replacement batteries to recharge this device is left to you to decide, but certainly batteries are not available in markets outside of Numeria itself-and even there, their availability isn't guaranteed. When this campaign begins, the mindrender baton Irovetti carries is fully powered and has 10 charges available. Charges are expended whenever the device is activated, as detailed below for each activation's 'Charges' entry.\n\nThe mindrender baton can be used as a [[Club|club]]."
powerTitle1: "Effect"
actionEconomy1: "`pf2:2`"
type1: "([[Interact]] ([[mental]]))"
frequency1: "once per day"
trigger1:
mechanics1: "You point the mindrender baton at a target creature within 60 feet and, by expending one charge, cause the target to suffer cripplingly painful headaches. The target takes `dice: 11d6` mental damage (DC 31 Will check), and is [[Stunned|Stunned 2]] on a critical failure."
powerTitle2: "Effect"
actionEconomy2: "`pf2:2`"
type2: "([[Interact]] ([[incapacitation]], [[mental]]))"
frequency2: "once per day"
trigger2:
mechanics2: "You point the mindrender baton at a target creature within 30 feet and, by expending two charges, disrupt the target's thoughts so that it sees the carrier of the mindrender baton as its commander and liege. The target must attempt DC 31 Will check save.\n\n**Critical Success** The target is unaffected.\n**Success** The target is [[Stunned|Stunned 1]] as it fights off the intrusion into its mind.\n**Failure** You take command of the target and it becomes controlled, following your orders; if you issue an obviously self-destructive order, the target doesn't act until you issue a new order. The creature can attempt a new DC 31 Will check save at the end of each of its turns; on a success, the effect ends. Another character can attempt a DC 32 [[Skills#Diplomacy|Diplomacy]] check (master) or DC 31 [[Skills#Intimidation|Intimidation]] check (master) check against the effect's DC of 31 to remove this effect before then, but if this attempt fails, the commanded creature becomes temporarily immune to that character's attempts to remove the effect via skills for 24 hours.\n**Critical Failure** As failure, but the target receives a new save only if you give a new order that is against its nature, such as to kill its allies. Otherwise, this effect persists for 24 hours, or until another character ends it via a skill check."
craft:

#========================================================#
#                   WEAPON PROPERTIES                    #
#========================================================#
range: 
ammoType:
damage:  
dmg1: 1d6
dmg1Type: Bludgeoning
dmg2:
dmg2Type:
weaponType: "Melee"
weaponCategory: "Simple"

#========================================================#
#                    ARMOR PROPERTIES                    #
#========================================================#
baseAC:
modAC:
dexCap:
strRequirement:
checkPenalty:
speedPenalty:
armorCategory:
resist:
immunity:
conditionImmunity:

#========================================================#
#                 MAGIC ITEM PROPERTIES                  #
#========================================================#
weaponBase: "Club"
armorBase:

---

```meta-bind-embed
[[Item Card Template]]
```
