# Dominicanessen van Neerbosch (Nijmegen)

Voormalig moederhuis (klooster Rosastichting) van de congregatie van de Dominicanessen van Neerbosch, Dennenstraat 97, nu kantoor van de congregatie; gemeentelijk monument, BAG-bouwjaar 1912. Het gebouw is het middendeel van een vroegere lange kloostervleugel waarvan de zijvleugels zijn gesloopt (foto's Van der Grinten, 1971-1972). Het model is één gesloten solid (genus 0), steunvrij printbaar op 1:1000.

## Bestanden

- `dominicanessen-van-neerbosch-nijmegen.glb`: één node `building:klooster`, meters, Y omhoog.
- `dominicanessen-van-neerbosch-nijmegen.json`: catalogusitem.
- `dominicanessen-van-neerbosch-nijmegen-1-100.stl` en `dominicanessen-van-neerbosch-nijmegen-1-1000.stl`: binaire STL in mm, Z omhoog.
- Generator: `scripts/generate-dominicanessen-van-neerbosch-nijmegen.mjs`.

## Oorsprong en oriëntatie

Oorsprong op het midden van de nok, RD 184968,37 / 427356,51. De X-as loopt langs de nok naar het zuidoosten (`xAxis` [0,57897, -0,81535], -54,6 graden in RD, uit de 3D BAG-nok), +Y wijst naar de voorgevel aan de Dennenstraat (noordoost). Hoogtes ten opzichte van maaiveld NAP +10,45 m (AHN: straat +10,6, achterkant +10,3); de bodem ligt 0,3 m onder dat maaiveld, `groundOffsetMetres` -0,45 en 14 `groundSamplePoints` rondom (niet in de kelderuitgang aan het eind van de achtervleugel, die ligt op NAP +9,1).

## Onderdelen

- Hoofdblok 21,7 × 10,8 m, twee bouwlagen, kroonlijst als kraag van 45 graden naar de goot op NAP +19,55 met boeiboord tot +20,2.
- Schilddak met nok NAP +25,64 (3D BAG), langsvlakken 43 graden, schilden 53 graden; twee schoorstenen op de nok tot NAP +27,2 (AHN) met een kraag.
- Hoeklisenen (1,0 m breed, 0,25 m uitspringend) en een middenrisaliet van 4,3 m die 0,3 m uitspringt, met de kroonlijst mee.
- Voordeur met bovenlicht als nis in de risaliet en een stoep van twee treden tot 0,7 m.
- Voordakkapel met segmentboogfronton (zijkanten NAP +21,75, top +22,45) en een boogdak dat tot het dakvlak terugloopt; achterdakkapel met plat dak op NAP +22,1.
- Achtervleugel van 5,55 × 13,75 m met zadeldak (nok NAP +19,25, goot +15,25) en topgevel.
- Aanbouw van één laag op de zuidoostkant met schilddak (nok NAP +18,75, goot +15,9).
- Vensters als blinde nissen van 0,35 m met een plafond onder 45 graden: zeven traveeën op twee lagen in de voorgevel, vier per laag in de achtergevel, drie in de noordwestgevel, één travee in de zuidoostgevel naast de aanbouw, vensters in aanbouw, achtervleugel, topgevel en beide dakkapellen.

## Geschat en weggelaten

- Uit de frontale foto van 1972 geschat: breedte van de risaliet, plaats en maat van de vensters en de deur, hoogte van de kroonlijst en de vorm van het fronton van de dakkapel.
- Vensters in de achter- en zijgevels, de achtervleugel en de aanbouw volgen het ritme van de voorgevel; van die kanten zijn geen foto's gevonden.
- Weggelaten: de witte omlijstingen, kozijnen, de lage hoekplinten, regenpijpen, het hekwerk en het verlaagde terras met trap naast de achtervleugel (lager dan 0,9 m of terrein).

## Controle

- Tijdelijke vitest: catalogus, origin, `replacesBuildings`, één component, genus 0, overhangopvulling < 3 % in volume en doorsneden.
- Export 1:1000 met en zonder landmarks: PDOK-pand 0268100000028576 verdwijnt (13 tegen 14 gebouwen); PDOK-maaiveld onder de voet min 0,20, mediaan 0,91, max 1,52 m.
- Vier kanten vergeleken met de PDOK-reconstructie en de foto's.
- [Controle op de kaart](http://localhost:3000/kaart/51.83398/5.82197/200/1x1/0).

## Bronnen

- Congregatie: <https://www.dominicanessenvanneerbosch.nl/contact/> (adres Dennenstraat 97).
- OpenStreetMap way 291824894 (naam, BAG-verwijzing, start_date 1912).
- Foto's op Wikimedia Commons: gemeentelijk monument 2302 (2013), Rosastichting (2015, 2020), Van der Grinten F78181, F26266 en F26267 (1971-1972).
- PDOK: 3D BAG (LoD2.2) van pand 0268100000028576, AHN dsm_05m en dtm_05m, luchtfoto Actueel_orthoHR, BAG-WFS.
