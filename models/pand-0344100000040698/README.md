# Voormalig hoofdpostkantoor Neude – Oudegrachtzijde (Utrecht)

Dit model beslaat het westelijke deel van het complex tussen de Oudegracht en
de Neude. De latere bouwmassa aan de pleinzijde heeft een eigen BAG-contour.
De oostelijke snede door de hal is daarom een vlakke, gesloten scheidingswand.
Alleen `NL.IMBAG.Pand.0344100000040698` wordt vervangen. De BAG vermeldt
bouwjaar 1913. De categorie is `architectuur`.

## Bestanden en gebruik

- [Catalogus en plaatsing](pand-0344100000040698.json)
- [GLB in meters, Y omhoog](pand-0344100000040698.glb)
- [Binaire STL in millimeters, Z omhoog, schaal 1:1000](pand-0344100000040698-1-1000.stl)
- [Generator met vaste meetgegevens](../../scripts/generate-pand-0344100000040698.mjs)

Voer vanuit de projectmap beide opdrachten uit om de drie bestanden te
genereren en een tweede exemplaar onder `reproduce/` te maken.

```sh
node scripts/generate-pand-0344100000040698.mjs
node scripts/generate-pand-0344100000040698.mjs --out reproduce
```

## Ligging en hoogten

Het midden van de lange rechte oostmuur ligt op RD (136535,4015 m,
456128,483 m). De lokale Y-as volgt die 60,757 m lange gevel naar het
noordnoordwesten. De X-as wijst loodrecht daarop circa 4,70° ten noorden van
oost. De volledige buitenring uit de BAG bepaalt de voet, inclusief de
terugsprongen tussen de gebogen uitbouwen en de middengevel.

De negen bemonsteringspunten volgen de noord-, west- en zuidzijde. Het AHN-DTM
loopt daar van 2,15 m NAP bij het zuidoosten tot circa 5,05 m aan de gracht.
De vlakke printvoet ligt op 1,95 m NAP, met voor de kaart een insnijding van
0,20 m ten opzichte van het laagste monster. De plint verdwijnt daardoor aan
de grachtzijde deels in de straat. De kaart levert het terrein.

| Bouwdeel | Hoogte in m NAP | Uitwerking |
| --- | ---: | --- |
| Noord- en zuidvleugel | 31,19 en 31,16 | Twee afzonderlijke noklijnen met westelijke eindschilden |
| Verbindingskap | 31,17 | Twee vlakken van circa 60° met kilgoten bij beide aansluitingen |
| Lage daken tussen de vleugels | 17,51 | Lichtstraten en hogere verbindingsstukken |
| Afgeronde uitbouwen | 23,23 en 23,11 | Afzonderlijke gebogen plattegronden met flauw geknikte daken |
| Middenbouw aan de gracht | 27,62 | Plat dak met U-vormig kanaal, kasten en ventilatoren |
| Glaskap bij de oostgrens | circa 24,79 | Alleen de westelijke strook met gebundelde glasroeden |
| Noordelijke en zuidelijke schacht | 32,19 en 34,97 | L-vormige opbouw en smalle schacht met uitkragende kop |

De hoofdmaten volgen de dakvlakken van 3D BAG en dwarsprofielen van het
AHN-DSM. De hoogste schacht volgt het aaneengesloten vlak rond 34,9 m NAP.
Een geïsoleerde DSM-piek tot circa 36,3 m is niet als extra spits opgevat.
De luchtfoto helpt bij de verdeling van de dakvensters en de installaties.
De dakvensters hebben een dubbele verzonken rand. Op de noordkap liggen er
vijf, op de zuidkap vier en op de westhelling van de verbindingskap zes.

## Schattingen en weggelaten onderdelen

De opname van boven toont de gevels maar beperkt. Er waren geen schuine
gevelbeelden bij de bronnen. De invulling van de traveeën, raamverdeling,
boogvorm, deuren en luifels is daarom een ontwerpinterpretatie. Ook de
functie van de ronde uitbouwen als trappenhuizen is aangenomen.

- Aan de gracht staan verticale penanten voor drie rijen smalle vensterstroken.
  Een dubbele entreenis met luifel markeert het midden. De vensters in de
  ronde koppen volgen plaatselijk de raaklijn aan de gevel.
- De noordzijde heeft brede onderpuien met segmentbogen, gekoppelde kozijnen
  en twee portalen. De zuidzijde heeft hogere borstweringen en kleinere
  openingen. De westelijke kopgevels hebben elk drie hoge vensters.
- De doorgangen zijn blinde nissen. De aangeleverde gegevens tonen geen
  aantoonbare doorgaande route door het pand. Binnenruimten en glas zijn
  massief uitgevoerd. De rest van de hal en de gevel aan de Neude horen bij
  het buurpand en blijven buiten de oostgrens.
- Fijne glasroeden, lamellen, kabels, afvoeren en afzonderlijke kleine
  ventilatoren zijn samengevoegd of weggelaten waar ze op deze schaal te
  dun zouden zijn. De positie en maat van technische kasten zijn benaderd.
  Er is geen afzonderlijke grondplaat.

## Controle

De vier schuine GLB-aanzichten zijn vergeleken met dezelfde aanzichten van de
meegeleverde 3D BAG LoD2.2-geometrie. De contour en nokken zijn ook over de
luchtfoto gelegd. De teruggetransformeerde onderrand volgt de BAG-ring
binnen 0,001 m. Het grondvlak meet circa 2.273,50 m².

De enige node `building:postkantoor-oudegracht` geeft `NoError`, één component
en genus 0. De GLB en STL bevatten dezelfde 9.020 driehoeken. Na samenvoegen
van gelijke posities heeft iedere rand twee tegengestelde richtingen en heeft
elke driehoek positieve oppervlakte. De STL meet 40,96 × 62,21 × 33,02 mm.
Het geometrische volume is 52,76 cm³.

Print met de vlakke voet omlaag. De grootste overhang boven de voet is 38,9°
vanaf verticaal. Vrijstaande delen zijn minimaal 0,9 mm breed ontworpen.
Fijner reliëf zit vast aan de massa. In de STL zijn op 0,10 mm laagafstand
330 doorsneden gecontroleerd op gesloten contouren. De controle gebeurde
met een geometrische doorsnedetest, zonder printerspecifieke slicer of
proefprint. De drie gegenereerde bestanden zijn per uitvoermap bytegewijs
vergeleken.

## Bronnen

Uitsluitend de meegeleverde bestanden met de URL's uit `bronnen.json`.

- [Kadaster, BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136398.64,456029.9,136598.64,456229.9,EPSG:28992) voor de pandgrens, aansluitende bebouwing en het bouwjaar.
- [AHN-DTM via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136398.64,456029.9,136598.64,456229.9&WIDTH=400&HEIGHT=400) voor het maaiveld op een raster van 0,5 m.
- [AHN-DSM via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136398.64,456029.9,136598.64,456229.9&WIDTH=400&HEIGHT=400) voor de kapprofielen, schachten en installaties op een raster van 0,5 m.
- [PDOK, Actueel Ortho HR](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136398.64,456029.9,136598.64,456229.9&WIDTH=1250&HEIGHT=1250&FORMAT=image/png) voor de dakindeling, met 0,16 m per beeldpunt in deze uitsnede.
- [3D BAG, pand 0344100000040698](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000040698) voor de CityJSON-dakvlakken en de vergelijking van de vier aanzichten.
