# De Kandelaar (Kollum)

Zaalkerk aan de Voorstraat 24 in Kollum: een verbouwde boerderij (BAG-bouwjaar 1910) die sinds 1941 in gebruik was bij de Hervormde Gemeente op Gereformeerde Grondslag, met een nieuwe rode frontgevel uit 1996; in 2021 gesloten. Het model wordt gegenereerd door `scripts/generate-de-kandelaar-kollum.mjs`.

## Bestanden

- `de-kandelaar-kollum.glb`: één node `building:kerk`, meters, Y omhoog.
- `de-kandelaar-kollum.json`: catalogusitem.
- `de-kandelaar-kollum-1-100.stl` en `de-kandelaar-kollum-1-1000.stl`: los te printen, Z omhoog, in millimeters.

## Oorsprong en oriëntatie

Oorsprong RD 205698,312 / 588355,001, midden in de zaal op de nokas. De x-as loopt langs de nok naar de frontgevel aan de noordkant (RD-hoek 96,09°), de y-as naar het westen. z = 0 ligt op NAP +1,75 m, het maaiveld langs de zaal; de onderkant ligt op -0,9 m omdat het maaiveld naar achteren 0,4 m daalt. `groundSamplePoints` liggen naast de zijmuren van de zaal en `groundOffsetMetres` is -0,5, zodat de voet ook bij de lagere achterkant in het PDOK-terrein staat.

## Onderdelen

- Zaal van 8,8 bij 16,7 m met zadeldak van 51° (nok NAP +10,78 m, goot NAP +5,3 m), in beide zijmuren vijf groepen van drie hoge rondboogvensters.
- Rode frontgevel als schijf die 0,2 m buiten de zijmuren en 0,25 m boven de dakvlakken steekt, met rondboogdeur, twee vensterparen en het ronde venster in de top.
- Lager achterdeel van 7,8 m breed (nok NAP +9,5 m, helling 49°) met een venster en een deur in de oostgevel.
- Plat tussenlid en een aanbouw met zadeldak langs de as (nok NAP +5,36 m) aan de oostkant achter.

Vensters, deuren en het ronde venster zijn blinde nissen van 0,35 m diep met een spitse bovenkant van 45°, zodat alles zonder steun print op 1:1000.

## Geschat en weggelaten

- Geschat uit foto's: maten en hoogtes van deur, vensters en rond venster, de vensterindeling van de westgevel (gespiegeld van de oostgevel) en de openingen in het achterdeel.
- Weggelaten: dakoverstek en witte gootbakken (kleiner dan 0,9 m), lantaarn, naambord, hekwerk en de plint.

## Controle

Eén gesloten solid (genus 0), steunvrij printbaar op 1:1000 (volumetoename onder 3 %). In een 1:1000-export vervangt het model het PDOK-pand en ligt de voet gemiddeld 0,56 m onder het PDOK-maaiveld (min 0,32, max 0,88).

## Bronnen

- [Reliwiki: Kollum, Voorstraat 24 - De Kandelaar](https://reliwiki.nl/index.php?curid=10939)
- [Wikidata Q41710198](https://www.wikidata.org/wiki/Q41710198) en [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:De_Kandelaar_(Kollum))
- [3D BAG, pand 0079100000358444](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0079100000358444)
- AHN dsm_05m en dtm_05m via [PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0), PDOK-luchtfoto en BAG.
