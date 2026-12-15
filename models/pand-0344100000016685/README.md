# Parkeergarage met hellingbanen (Utrecht)

Het open parkeerdak onderscheidt dit gebouw. Twee banen lopen in tegengestelde
richting en aan de noordkant verdwijnt de lage baan onder de hoge. De luchtfoto
toont parkeervakken, drie gearceerde zones en twee ongelijke hoekopbouwen.
De catalogus gebruikt een beschrijvende naam en de categorie `architectuur`.
Het model vervangt uitsluitend `NL.IMBAG.Pand.0344100000016685`.

## Bestanden en generatie

- [Generator](../../scripts/generate-pand-0344100000016685.mjs) met vaste maten en bronverwijzingen
- [Catalogus en plaatsing](pand-0344100000016685.json)
- [GLB](pand-0344100000016685.glb) in meters, Y omhoog, één node `building:parkeergarage`
- [Binaire STL](pand-0344100000016685-1-1000.stl) op 1:1000, millimeters, Z omhoog

Voer in de hoofdmap beide opdrachten uit om de bestanden te reproduceren.

```sh
node scripts/generate-pand-0344100000016685.mjs
node scripts/generate-pand-0344100000016685.mjs --out reproduce
```

## Ligging en maatvoering

Het grondvlak volgt de BAG-ring van 1.823,61 m², met de inspringende hoeken.
Vanaf de westelijke hoek van de 45,52 m lange zuidgevel ligt het nulpunt
20 m langs de gevel en 17 m naar binnen, op RD (136668,976 m, 455641,307 m).
De lokale X-as volgt die gevel onder 18,835° ten noorden van oost.
De Y-as wijst naar het noordnoordwesten. De windrichtingen hieronder zijn
lokaal. De negen terreinpunten liggen langs de vier gevels. Het DTM loopt
daar van 4,30 tot 4,99 m NAP. De vlakke onderzijde ligt op modelhoogte nul,
overeenkomend met 4,08 m NAP bij een plaatsingsmarge van −0,22 m.

| Onderdeel | Afgeleide maat | Onderbouwing |
| --- | --- | --- |
| Westelijke en oostelijke keerplaats | 15,58 en 16,99 m NAP | Vlakke delen in meerdere DSM-profielen |
| Hellingbanen | 4,82% tussen X = −12,18 en +17,10 m | Lineair tussen de keerplaatsen, met omgekeerde helling aan de noordzijde |
| Sprong in de noordbaan | 2,82 m bij X = 6,40 m | DSM circa 14,7 en 17,5 m NAP, scheidslijn ook in 3D BAG |
| Zuidwestelijke opbouw | 17,94 m NAP | Vlak dak in DSM en luchtfoto, ontbreekt als apart dak in LoD2.2 |
| Noordoostelijke kern en portaal | 21,01 en 19,41 m NAP | DSM en twee afzonderlijke dakvlakken in LoD2.2 |

De dekken zijn uit doorlopende dwarsprofielen met vlakke en hellende stukken
opgebouwd en langs de BAG-ring afgesneden. De dwarswand bij de sprong heeft
een vlakke deksteen van 1,04 m breed. De belijning is 0,19 m diep gegraveerd.
De drie lichtpunten langs de middenrand zijn afgeleid uit de schaduwen en
plaatselijke hoogtepieken. De westelijke lamphoogte is geschat.

## Gevels en benaderingen

Er zijn alleen een verticale luchtfoto, contouren en hoogtedata meegeleverd.
Het gevelritme onder het dak is daarom een interpretatie. De maat van de
deksprong is ook gebruikt als verdiepingshoogte.

- **Zuid** heeft een fijn repetitief scherm dat aan de zuidoosthoek omloopt.
  Vier banden met verspringende zeshoekige nissen geven het patroon op
  printschaal weer. De precieze gatenvorm en aantallen zijn geschat.
- **West** heeft drie poortnissen met gedeelde stijlen en een doorlopende
  bovendorpel. Drie BAG-segmenten van 2,31 tot 2,46 m, gescheiden door circa
  1 m, suggereren die indeling. De verkeersrichting is onbekend.
- **Noord** volgt met twee reeksen ventilatiekozijnen de verspringende
  vloeren. De hoge hoekopbouw is als trappenhuis met een lager portaal,
  gekoppelde vensters en een eigen toegang uitgewerkt.
- **Oost** heeft brede dubbele openingen en doorgaande vloerbanden tussen
  de terugliggende hoek en het hoge trappenhuis. De lage opbouw aan de
  overzijde heeft een eigen raamritme. Het gebruik van de opbouwen als
  trappenhuis en de deurposities zijn aannames.

## Vereenvoudigd of weggelaten

Deuren, ventilatieopeningen, inritten en de doorgang onder het dek zijn
blinde nissen met schuine bovenzijden. Het interieur, doorlopende tunnels
en losse horizontale overspanningen vervallen om zonder steun te printen.
Dunne hekken zijn massieve opstanden. De lichtmasten zijn ingekort of
verdikt tot robuuste posten met een schacht van 0,98 m. Dubbele verfstrepen
zijn samengenomen, de arceringen zijn vereenvoudigd en de pijl is verbreed.
Plaatselijke kleurvlakken, herstelplekken, losse objecten, auto's en
straatmeubilair zijn weggelaten. Ze zijn geen vaste bouwdelen of hebben
geen aantoonbaar hoogteverschil. Er is geen terrein of grondplaat toegevoegd.

## Controle

- De GLB is vanuit vier richtingen bekeken naast de meegeleverde LoD2.2-geometrie.
  Schuine referentiefoto's ontbraken. De naar RD teruggerekende onderrand is
  over de luchtfoto gelegd. De maximale afstand van de BAG-hoekpunten tot
  de modelrand is kleiner dan 0,001 m. Het dakbeeld vertoont perspectiefverschuiving.
- Eén gesloten solid, `NoError`, genus 0, 8.854 driehoeken. Elke rand in GLB en STL wordt door precies twee driehoeken in
  tegengestelde richting doorlopen, gemeten op de puntcoördinaten. Er zijn geen driehoeken zonder oppervlakte.
- De STL meet 56,57 × 34,85 × 16,93 mm. Het geometrisch volume is 22,23 cm³.
  De grootste overhang buiten de vlakke voet is 36,74° ten opzichte van de
  verticaal, naar boven afgerond.
- De binaire STL is opnieuw ingelezen en met manifold-3d in 1.693 horizontale
  doorsneden gecontroleerd, met een stap van 0,01 mm. Elke doorsnede past
  binnen de voorgaande met 0,01 mm uitzetting. Geen afzonderlijk deel van
  een doorsnede verdween bij 0,45 mm inwaartse offset. Dit is een geometrische
  toets. Er is geen fysieke proefprint gemaakt.
- De JSON, GLB en STL in `models/` en `reproduce/` zijn per bestand byte voor
  byte vergeleken en identiek.

## Bronnen

De vijf URL's uit `bronnen.json` staan ook in de catalogus. De generator
gebruikt alleen de daarvan afgeleide constanten.

- [PDOK BAG WFS, panden](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136573.4,455532.85,136773.4,455732.85,EPSG:28992) voor de contour en identificatie.
- [PDOK AHN DTM 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136573.4,455532.85,136773.4,455732.85&WIDTH=400&HEIGHT=400) voor straatpeilen.
- [PDOK AHN DSM 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136573.4,455532.85,136773.4,455732.85&WIDTH=400&HEIGHT=400) voor hellingen, randen en opbouwen.
- [PDOK Actueel ortho HR, 0,16 m per pixel](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136573.4,455532.85,136773.4,455732.85&WIDTH=1250&HEIGHT=1250&FORMAT=image/png) voor het dakbeeld en de zichtbare gevelranden.
- [3D BAG, CityJSON van het pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000016685) voor de dakvlakken en de vergelijking met LoD2.2.
