# Hoofdpostkantoor Neude (Utrecht)

Het model omvat het oostelijke pand van het voormalige hoofdpostkantoor, met de
pleinwand, de beide zijvleugels en het deel van de glazen halkap binnen de BAG-grens.
De identificatie als hoofdpostkantoor volgt uit de ligging en de herkenbare
plattegrond. De BAG vermeldt bouwjaar 1924. De cataloguscategorie is
`architectuur`. Alleen `NL.IMBAG.Pand.0344100000040699` wordt vervangen.
Het terrein en het westelijke buurpand blijven behouden.

## Bestanden en generatie

- [GLB](pand-0344100000040699.glb) in meters, Y omhoog, met één node `building:Hoofdpostkantoor Neude`.
- [Catalogus](pand-0344100000040699.json) met RD-plaatsing, maaiveldpunten en bronverwijzingen.
- [Binaire STL](pand-0344100000040699-1-1000.stl) op 1:1000, in millimeters, Z omhoog. Leg het vlakke grondvlak op het printbed.

De [generator](../../scripts/generate-pand-0344100000040699.mjs) bevat de
invoer als constanten en gebruikt `writeLandmark` uit `efteling-kit.mjs`.
Voer deze opdrachten uit in de hoofdmap voor de gewone en de onafhankelijke uitvoer.

```sh
node scripts/generate-pand-0344100000040699.mjs
node scripts/generate-pand-0344100000040699.mjs --out reproduce
```

## Ligging en maten

De oorsprong op RD (136535,4015 m oost, 456128,483 m noord) ligt halverwege
de 60,757 m lange westelijke bouwmuur. De lokale X-as staat hier haaks op
en wijst naar de Neude, 4,70° noordelijk van oost. De Y-as loopt langs de
bouwmuur naar het noorden. De pleinwand tussen de torens meet 29,07 m.

De dertien meetpunten rondom het pand liggen volgens het AHN-terreinmodel
op circa 3,34 tot 3,89 m NAP. De verdiepte stroken langs de pleinwand
vallen buiten de bemonstering. Daarom is voor de constructie 3,30 m NAP
als nulpeil gekozen. De kaart laat de voet 0,20 m in het terrein zakken.

| Onderdeel | Hoogte in m NAP | Bepaling |
| --- | ---: | --- |
| Nok van het voorhuis | 34,25 | 3D BAG en AHN |
| Noordelijke en zuidelijke nok | 31,17 en 31,20 | 3D BAG, per vleugel vereffend |
| Nok van de glaskap | 28,48 | 3D BAG, zonder toegevoegd roedereliëf |
| Plat langs de glaskap | 23,56 | AHN en 3D BAG |
| Zuidelijke en noordelijke torenkruin | 23,21 en 23,19 | Benadering uit het AHN |

## Vorm en interpretatie

- **Pleinzijde.** Twee vierkante torens met flauwe schilden flankeren het hogere voorhuis. De kap heeft twee steile langsvlakken, twee eindschilden en een langgerekte dakkapel. De terugliggende hoekpartijen hebben gekoppelde vensters. De middenpartij heeft drie hoge vensterassen, een dubbele portaalnis, een middenstijl en twee gefacetteerde postamenten.
- **Noord- en zuidzijde.** De nokken lopen vrijwel evenwijdig aan de zijstraten. De aansluitende kappen volgen de verschillende richtingen van de kopgevels. Snijdende dakvlakken vormen de kilgoten. De sprongen in de BAG begrenzen de hogere venstergroepen boven de geschatte zijtoegangen. De daklichten zijn in de helling opgenomen.
- **Hal en westzijde.** De luchtfoto toont een glazen schildkap met vier hoekroeden en een korte nok. De dwarsroeden zijn gegroepeerd en verbreed. Op het plat staan twee groepen installatiekasten en een langwerpige opbouw. De gedeelde bouwmuur volgt de grens met pand 0344100000040698. De doorlopende daken eindigen daar in een vlakke doorsnede.

De meegeleverde luchtfoto geeft een bovenaanzicht. Schuine gevelbeelden
ontbreken. De kozijnindeling, verdiepingshoogten, deurvormen, functie van de
zijrisalieten en het reliëf rond de entree zijn interpretaties. De gevels
zijn dus minder zeker dan de dakvorm en de voetafdruk. De positie van de
daken volgt de hoogtegegevens vanwege de beeldverschuiving op de luchtfoto.

## Vereenvoudigd of weggelaten

Vensters zijn doorgaans 0,38 m diepe blinde nissen met schuine neggen.
De twee hoofddeuren liggen 0,75 m terug in een massief portaal. Schuine
kragen ondersteunen de luifel en de gevelbanden. Vrijstaande dunne stijlen
en horizontale overspanningen zijn vermeden. De hoofdroeden zijn ten minste
0,94 m breed. Ondiep reliëf is overal verbonden met de achterliggende massa.

Fijne glasverdelingen, losse letters, beeldhouwwerk, leidingen en kleine
dakonderdelen zijn samengevoegd of weggelaten vanwege de printschaal en
het ontbreken van aanzichten. De hal is massief. Verdiepte buitenstroken,
straatmeubilair en bestrating behoren tot de omgeving en zijn niet opgenomen.

## Controle

- De twee generaties gaven byte voor byte dezelfde GLB, JSON en STL.
- Eén gesloten volume met status `NoError`, genus 0 en 5.970 driehoeken. GLB en STL hebben na asomzetting dezelfde driehoeken. Elke rand komt tweemaal in tegengestelde richting voor en alle driehoeken hebben positief oppervlak.
- De vlakke voet meet 1.881,25 m². Bij terugrekening naar RD wijken de hoekpunten van de voetrand en de BAG-contour minder dan 0,001 m van elkaar af.
- De GLB is schuin bekeken vanuit vier richtingen en vergeleken met de meegeleverde LoD2.2-geometrie. De dakindeling is ook vergeleken met de luchtfoto. Op 6.715 geldige DSM-celcentra minstens 1 m binnen de BAG-grens is de mediane absolute afwijking van het bovenste modelvlak 0,11 m. Bij 95,2% is deze kleiner dan 1 m. Rond installatiekasten en een dakrand komen lokale verschillen tot circa 5 m voor.
- De STL meet 34,91 × 62,58 × 30,95 mm en omsluit 43,18 cm³. De steilste overhang boven de voet is 39,71° ten opzichte van verticaal. Alle 155 programmatisch gesneden doorsneden met 0,20 mm tussenafstand hebben gesloten contouren. Er is geen fysieke proefprint gemaakt.

## Bronnen

Alle links komen uit het meegeleverde `bronnen.json`.

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136459.98,456039.35,136659.98,456239.35,EPSG:28992) voor contour, bouwjaar en aansluiting op het buurpand.
- [AHN DTM 0,5 m via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136459.98,456039.35,136659.98,456239.35&WIDTH=400&HEIGHT=400) voor het maaiveld.
- [AHN DSM 0,5 m via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136459.98,456039.35,136659.98,456239.35&WIDTH=400&HEIGHT=400) voor de dakprofielen, torens en opbouwen.
- [PDOK Actueel Ortho HR](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136459.98,456039.35,136659.98,456239.35&WIDTH=1250&HEIGHT=1250&FORMAT=image/png) als visuele referentie voor de kapindeling, glasroeden en daklichten.
- [3D BAG, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000040699) voor de dakvlakken en nokhoogten. De vlakken zijn vereenvoudigd en opnieuw geconstrueerd.
