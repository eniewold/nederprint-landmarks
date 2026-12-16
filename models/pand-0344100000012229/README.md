# Onderwijsgebouw met hoektoren (Utrecht)

Dit Utrechtse hoekpand bestaat uit twee hoge straatvleugels, een kortere
hofvleugel en een reeks lagere gebouwen naar het westen. De BAG vermeldt
bouwjaar 1650 en de gebruiksdoelen onderwijs, wonen en industrie. De naam
is beschrijvend. De categorie is `stadspand`. Alleen
`NL.IMBAG.Pand.0344100000012229` wordt vervangen.

## Bestanden en generatie

- [Catalogus en plaatsing](pand-0344100000012229.json)
- [GLB in meters, Y omhoog](pand-0344100000012229.glb)
- [Binaire STL in millimeters, Z omhoog, schaal 1:1000](pand-0344100000012229-1-1000.stl)
- [Generator](../../scripts/generate-pand-0344100000012229.mjs)

Voer vanuit de projectmap beide opdrachten uit om de normale uitvoer en
een afzonderlijke controlekopie te maken.

```sh
node scripts/generate-pand-0344100000012229.mjs
node scripts/generate-pand-0344100000012229.mjs --out reproduce
```

De generator bevat alle maten en bronverwijzingen. Hij gebruikt
`efteling-kit.mjs` en `writeLandmark` en werkt zonder netwerk.

## Plaatsing

De oorsprong op RD (136500,000 / 455675,973 m) ligt bij het midden van de
zuidoostelijke topgevel. De lokale X-as volgt de rechte gevellijn richting
hoektoren, 29,2084° tegen de klok in vanaf RD-oost. De Y-as wijst de hof in.
De lange straatvleugel heeft een eigen as langs de gevel voorbij de toren.

De 117 punten van de open BAG-ring bepalen de grondvorm van 1.300,68 m².
Het DTM geeft bij de westvleugel 2,54 tot 2,62 m NAP en aan de hoge
straatgevels circa 3,00 tot 3,10 m NAP op de zes bemonsteringspunten.
De vlakke onderzijde ligt op rekenpeil 2,34 m NAP. Bij kaartplaatsing
zakt de voet 0,20 m onder het laagste bemonsterde maaiveld.
De hof, het omringende terrein en de buurpanden blijven buiten het model.

## Daken en gevels

| Bouwdeel | Peil in m NAP | Uitwerking |
| --- | ---: | --- |
| Voorvleugel | 17,9 tot 24,70 | Steil zadeldak, dwarskap, schoorsteen en vijf dakkapellen aan de straat |
| Lange straatvleugel | 18,05 tot 24,73 | Schuin dak rond een plat veld op 24,29, negen dakkapellen aan de straat en een tweede dwarskap |
| Achterste deel | 24,73 | Smaller bovenvlak met eindschild, twee dakkapellen aan de binnenzijde en zes daklichten |
| Hoek | 25,98 tot circa 29,67 | Achtkantige kroon en geknikte spits met afgeplatte top |
| Hofvleugel | 17,22 tot 22,78 | Eindschild, lagere aansluitende kap, steunberen en hoge boognissen |
| Laag hofgebouw | 6,5 tot 7,32 | Flauw hellend zadeldak met smalle aansluiting op de voorvleugel |
| Westvleugel | circa 10,5 tot 16,62 | Lange pannenkap met ongelijke goten, haaks dak en lagere platte beëindiging |

De nokken, goten en aansluitingen zijn afgeleid uit de dakvlakken van
3D BAG en gecontroleerd aan het AHN. Het model gebruikt doorsnijdende
dakvlakken en afzonderlijke bouwdelen. De luchtfoto toont onder meer de
twee dwarskappen, het ritme van de dakopeningen, de groepen daklichten
en de wisseling van dakbedekking aan de westzijde.

## Schattingen en vereenvoudigingen

De meegeleverde luchtfoto toont de gevels sterk verkort. Schuine
gevelbeelden waren niet beschikbaar. De twee middenpartijen volgen de
uitsprongen in de BAG. De verdiepingshoogten, raamverdeling, getrapte
kozijnen, ronde zoldervensters, dubbele deur en kleinere toegang zijn
een interpretatie van het beschikbare gevelritme. Voor de hof en de
achtergevel zijn de vensters minder zeker. De gedeelde muren zijn grotendeels
blind gehouden. De twee toegangen zijn gesloten nissen met afgeschuinde
bovenzijden. Een open doorgang is met deze gegevens niet vast te stellen.

Rond de toren ontbreken DSM-cellen. De hoogste plaatselijke DSM-punten
liggen rond 27,8 m NAP. De spits volgt bij benadering het hoogste hoekpunt
van het hellende 3D BAG-vlak. De knik en de precieze topvorm zijn geschat.
Dakkapellen zijn vereenvoudigd tot kleine zadeldaken met een verdiept
venster. De vormen van de daklichten en de opbouwen zijn schematisch.
Losse roeden, gootdelen, ornamenten en kleine dakdoorvoeren zouden op
deze schaal onder de printmaat vallen en zijn weggelaten.

Voor de print zijn de twee dunne uiteinden van de hofmuren verbreed tot
circa 0,96 m. De scherpe punt bij BAG-hoek 59 wijkt daardoor plaatselijk
0,48 m af. De poortlijst springt 0,41 m naar voren. Het overige reliëf
bestaat uit geïntegreerde stijlen, lijsten en ondiepe nissen. De voet
beslaat 1.308,77 m², ongeveer 0,62% meer dan de BAG-ring.

## Controle

- De voet is via de catalogusassen met de BAG en de gegeorefereerde
  luchtfoto vergeleken. De GLB is schuin bekeken vanuit vier richtingen
  naast de meegeleverde LoD2.2-geometrie, met bijzondere aandacht voor
  de twee straatgevels, de hof, de achterzijde en de lage westvleugel.
- Op een raster van 0,10 m over het gezamenlijke grondvlak verschilt de
  bovenkant van het model bij circa 90% van de punten hoogstens 0,50 m
  van 3D BAG. De grootste verschillen zitten onder andere bij de toren,
  dakkapellen en aansluitingen van de lagere daken.
- Eén gesloten node `building:hoekpand-met-hoektoren`, status `NoError`,
  één component, genus 0 en 18.418 driehoeken. De GLB en de STL hebben na
  asomzetting dezelfde driehoeken. Elke STL-rib heeft twee tegengesteld
  gerichte buren.
- De print meet 74,35 × 45,29 × 27,33 mm. De grootste overhang vanaf de
  verticaal is 40,11° buiten de vlakke voet. Een lokale geometrische
  snijcontrole op 137 hoogtes met stappen van 0,20 mm gaf uitsluitend
  gesloten contouren. Er is geen fysieke proefprint gemaakt.
- JSON, GLB en STL uit beide generaties zijn per bestand bytegewijs
  vergeleken en identiek.

## Bronnen

Alleen de meegeleverde uitsneden uit `bronnen.json` zijn gebruikt.

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=136408.68,455592.37,136608.68,455792.37,EPSG:28992) voor contour, belendingen, bouwjaar en gebruiksdoelen.
- [AHN DTM 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136408.68,455592.37,136608.68,455792.37&WIDTH=400&HEIGHT=400) voor het maaiveld.
- [AHN DSM 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=136408.68,455592.37,136608.68,455792.37&WIDTH=400&HEIGHT=400) voor de dakprofielen en hoogtes.
- [PDOK Actueel ortho HR](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=136408.68,455592.37,136608.68,455792.37&WIDTH=1250&HEIGHT=1250&FORMAT=image/png) als visuele referentie, hier 0,16 m per pixel.
- [3D BAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000012229) voor dakvlakken en controle van de vorm. TU Delft en 3DGI, CC BY 4.0.
