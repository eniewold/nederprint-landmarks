# Hoekpand met toren (Utrecht)

Stadspand uit 1904 volgens de BAG. Het model vervangt uitsluitend
`NL.IMBAG.Pand.0344100000037403`. De naam beschrijft de vorm van het pand.

## Bestanden

- [GLB](pand-0344100000037403.glb) in meters, Y omhoog, met één node `building:Hoekpand met toren`.
- [Catalogus](pand-0344100000037403.json) met RD-plaatsing, hoogtes en bron-URL's.
- [Binaire STL](pand-0344100000037403-1-1000.stl) op 1:1000, in millimeters, Z omhoog. Liggend op de vlakke voet meet het model 46,96 × 19,91 × 31,66 mm.
- [Generator](../../scripts/generate-pand-0344100000037403.mjs) met vaste invoer en `writeLandmark` uit de Efteling-kit.

## Plaats en peil

De oorsprong op de plattegrond is het hart van de westelijke topgevel op
RD (136910,248 m, 456157,220 m). De lokale X-as staat haaks op de westgevel
en loopt naar het oostzuidoosten. De Y-as volgt de gevel naar het noordnoordoosten.
De voet volgt alle 42 punten van de BAG-ring en beslaat 691,875 m².

De zeven meetpunten liggen langs de west- en zuidgevel. Het AHN-maaiveld
loopt van ongeveer 3,54 m NAP bij de toren naar 3,19 m NAP aan het oosteinde.
De printvoet ligt op 2,25 m NAP. De plaatsing zakt daarom 0,94 m onder het
laagste bemonsterde straatpeil. Zo blijft de circa 7,3 m lange westelijke
uitloper van de BAG ook bij los printen minstens 0,95 mm dik. De bovenzijde
daarvan volgt het straatpeil. De luchtfoto en het DSM laten daar geen gebouw
boven straatniveau zien. Ook de 3D BAG laat die uitloper grotendeels weg.

## Bouwvorm en hoogtes

De generator snijdt de volumes af met dakvlakken en verbindt ze met
dwarskappen, erkers en geprofileerde lijsten. De hoogtewaarden zijn
modelmaten afgeleid uit de dakvlakken van 3D BAG en dwarsprofielen in het AHN.

| Bouwdeel | Hoogte in m NAP | Uitwerking |
| --- | ---: | --- |
| Westzijde | 20,05 | Afgeschuind dak met drie topgevels, middenstrook en schoorsteen |
| Zuidwesthoek | 27,56 tot 33,91 | Vierkante toren met afgeronde straathoek, kraag en vierzijdige spits |
| Zuidgevel | 15,24 en 18,47 | Verspringende kroonlijsten, steile schilden en vier dakkapellen |
| Straaterker | 26,03 | Geknikte voet en achtzijdige kap |
| Midden | 22,98 | Brede achthoek met vlakke afdekking op de naad van de vleugels |
| Noordzijde | 13,86 | Verdiept tussendak tussen de hogere vleugels |
| Oostzijde | 22,29 tot 22,33 | Hoger dak met twee dakkapellen, dwarskap en gegroepeerde installaties |
| Zuidoosthoek | 18,18 | Kleine veelhoekige kap naast het hoge dakschild |
| Lage oostbouw | circa 8,4 tot 9,8 | Lessenaarsdak aan de erfzijde |

Het DSM toont aan de noordkant een vrij vlak, laag vak waar de automatische
3D BAG-reconstructie een schuine overgang maakt. Hier volgt het model het
DSM en de dakranden in de luchtfoto. Het buurpand sluit langs de noordelijke
perceelsgrens aan tot ongeveer 15,2 m NAP. De scheidingswand blijft daar
blind. Hogerop en langs het verdiepte dak zijn vensters uitgewerkt.

## Geschat en weggelaten

Er zijn geen schuine gevelbeelden meegeleverd. De gevelindeling is een
interpretatie van de gevelbreedtes, dakassen, bouwhoogtes en het bouwjaar.
Dit geldt voor de westelijke toegang met dubbele deur en booglicht, de
verdeling van de kozijnen en bovenlichten, de torennissen, pilasters en
lijstprofielen. Ook de exacte vorm van de kleine kappen en de functie van
de lichte dakstrook zijn onzeker. De bronnen tonen geen aantoonbare open
doorgang. De deuren zijn als blinde nissen uitgevoerd.

De kozijnen hebben een ondiepe dagkant en een tweede verdieping tot circa
0,4 m in de gevel. Bovendorpels en uitstekende lijsten hebben een schuine
onderzijde. De torenspits eindigt in een vlak van 0,92 × 0,92 mm op printschaal.
Losse roeden, daknaden, dunne leidingen en afzonderlijke kleine dakarmaturen
zijn te fijn voor deze schaal. De grotere installatiegroepen zijn als
verbonden volumes weergegeven. Er zijn geen interieurs of buurpanden toegevoegd.

## Controle en reproductie

Vanuit de projectmap zijn beide opdrachten uitgevoerd.

```sh
node scripts/generate-pand-0344100000037403.mjs
node scripts/generate-pand-0344100000037403.mjs --out reproduce
```

- GLB, JSON en STL zijn per bestand bytegelijk in beide uitvoermappen.
- De GLB is vanuit vier richtingen vergeleken met de meegeleverde LoD2.2-geometrie. De BAG-ring is over de luchtfoto gelegd. Na terugrekening naar RD wijken de hoekpunten van de STL-voet minder dan 0,001 m af van de BAG.
- GLB en STL hebben na asomzetting dezelfde 11.408 driehoeken. Eén gesloten component, status `NoError`, genus 0, volume 11,84 cm³ op printschaal. Iedere STL-rib heeft twee tegengesteld gerichte buren. Geen driehoeken met nul oppervlakte.
- De grootste neerwaartse overhang boven de voet is 40,0° ten opzichte van de verticaal. Een geometrische doorsnedecontrole op de STL gaf op 317 hoogtes met 0,1 mm tussenafstand uitsluitend gesloten contouren. Er is geen fysieke proefprint gemaakt.

## Bronnen

Alleen de vijf lokaal aangeleverde bestanden zijn gebruikt. De volledige
aanvraag-URL's uit `bronnen.json` staan in het veld `sources` van de catalogus.

- Kadaster via PDOK, `bag.json` – pandcontour, bouwjaar, gebruik en aansluitende bebouwing.
- Rijkswaterstaat via PDOK, AHN `dtm.tif` en `dsm.tif` – maaiveld en oppervlak op een raster van 0,5 m.
- PDOK, `luchtfoto.png`, laag Actueel_orthoHR – oriëntatie, dakranden, kapvormen en dakobjecten. De uitsnede beslaat 200 m bij 1.250 pixels, dus 0,16 m per pixel.
- [3D BAG, TU Delft en 3DGI](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000037403), CC BY 4.0 – CityJSON, LoD2.2. Dakvlakken en peilen zijn geïnterpreteerd en vereenvoudigd voor de print.
