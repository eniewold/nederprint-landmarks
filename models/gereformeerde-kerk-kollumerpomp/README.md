# Gereformeerde kerk (Kollumerpomp)

Neoromaanse zaalkerk zonder toren aan de Foijingaweg 54 in Kollumerpomp, in gebruik genomen in 1906, met een aangebouwde consistoriekamer. Het model wordt gegenereerd door `scripts/generate-gereformeerde-kerk-kollumerpomp.mjs`.

## Bestanden

- `gereformeerde-kerk-kollumerpomp.glb`: één node `building:kerk`, meters, Y omhoog.
- `gereformeerde-kerk-kollumerpomp.json`: catalogusitem.
- `gereformeerde-kerk-kollumerpomp-1-100.stl` en `gereformeerde-kerk-kollumerpomp-1-1000.stl`: los te printen, Z omhoog, in millimeters.

## Oorsprong en oriëntatie

Oorsprong RD 208519,481 / 591130,876, midden in de zaal op de nokas. De x-as loopt langs de nok naar de frontgevel aan de weg (noordoost, RD-hoek 52,11°), de y-as naar het noordwesten. z = 0 ligt op NAP +0,40 m, het maaiveld langs de zaal; de onderkant ligt op -0,9 m omdat het maaiveld van voor (NAP +0,65) naar achter (NAP +0,1) daalt. `groundSamplePoints` liggen langs beide zijgevels, voor de frontgevel en achter de consistorie; `groundOffsetMetres` is -0,4, zodat de voet ook aan de lage achterkant in het PDOK-terrein staat.

## Onderdelen

- Zaal van 18,2 bij 9,6 m met zadeldak van 43,5° (nok NAP +10,70 m, goot NAP +6,14 m) en een gootoverstek van 0,25 m met een schuine onderkant van 45°.
- Topgevel naar de weg, 0,3 m boven de dakvlakken, met hoekpijlers die naar voren en opzij uitsteken en een wit kapstuk met pinakel dragen (top NAP +7,35 m), twee lisenen langs de middentravee en het verhoogde middenstuk met de jaarsteen en een frontonnetje (top NAP +10,95 m).
- In de frontgevel een rondboogdeur met een luifeltje, twee rondboogvensters, een hoog middenvenster en het ronde venster in de top.
- In beide zijgevels vijf rondboogvensters met lisenen tussen de travees.
- Lagere consistoriekamer van 5,9 bij 8,9 m met zadeldak in dezelfde richting (nok NAP +8,62 m, goot NAP +4,4 m), met een venster in de zuidoostgevel en de achtergevel.
- Plat aanbouwtje (NAP +2,65 m) aan de noordwestkant van de consistorie met een deur aan de voorzijde.
- Schoorsteen op de achtergevel van de zaal (top NAP +11,69 m).

Vensters, deuren en het ronde venster zijn blinde nissen van 0,35 m diep met een spitse bovenkant van 45°, zodat alles zonder steun print op 1:1000.

## Geschat en weggelaten

- Geschat uit foto's: maten en hoogtes van deur, vensters, rond venster, luifeltje, lisenen en pinakels, en de vensters van de consistorie (de achter- en zijgevels daarvan staan op geen enkele foto). De hoogte van het middenstuk volgt het AHN; op de foto's lijkt het hoger, maar de lage camerahoek vertekent.
- Weggelaten: de getrapte boogfriezen langs de gevelranden, de windvaan, het hekwerk en de plint (kleiner dan 0,9 m of te dun).

## Controle

Eén gesloten solid (genus 0), steunvrij printbaar op 1:1000 (volumetoename onder 3 %). In een 1:1000-export vervangt het model het PDOK-pand en ligt de voet gemiddeld 0,68 m onder het PDOK-maaiveld (min 0,44, max 0,97).

## Bronnen

- [Reliwiki: Kollumerpomp, Foijingaweg 54 - Gereformeerde Kerk](https://reliwiki.nl/index.php?title=Kollumerpomp,_Foijingaweg_54_-_Gereformeerde_Kerk)
- [Wikipedia: Gereformeerde kerk (Kollumerpomp)](https://nl.wikipedia.org/wiki/Gereformeerde_kerk_(Kollumerpomp)), [Wikidata Q12012870](https://www.wikidata.org/wiki/Q12012870) en [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Gereformeerde_kerk,_Kollumerpomp)
- [3D BAG, pand 0079100000365661](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0079100000365661)
- AHN dsm_05m en dtm_05m via [PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0), PDOK-luchtfoto en BAG.
