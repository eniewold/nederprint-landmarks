# Spuistraat 134 (Amsterdam)

Dit onderwijsgebouw uit 1984 staat tussen de Spuistraat en het Singel. De twee lange gevels lopen onder een kleine hoek ten opzichte van elkaar. Vijf vleugels aan het water en vier aan de straat wisselen elkaar af langs een hoge middengang met daklichten. De cataloguscategorie is `architectuur`.

## Bestanden en plaatsing

- [GLB voor de kaart](spuistraat-134-amsterdam.glb) in meters, Y omhoog, met één node `building:Spuistraat 134`.
- [Catalogusitem](spuistraat-134-amsterdam.json) met de plaatsing, maten en bronlinks.
- [Binaire STL op 1:1000](spuistraat-134-amsterdam-1-1000.stl) in millimeters, Z omhoog. Leg de vlakke voet op het printbed.

De oorsprong bij de middengang ligt op RD (121118,73 / 487450,44) in EPSG:28992. X wijst naar het oosten en Y naar het noorden. De plaatsing, de vier meetpunten langs het Singel en de terugvalhoogte van 43,819 m in het PDOK-hoogtestelsel zijn overgenomen uit het bestaande ontwerp. Het rekenpeil is 0,829 m NAP. Het AHN-terreinmodel geeft op de vier punten 0,97 tot 1,02 m NAP. De voet loopt tot 0,55 m onder het rekenpeil.

Alleen `NL.IMBAG.Pand.0363100012165429` wordt vervangen. De voet volgt de BAG-contour. Een teruglopende lijn van enkele millimeters en een uitloper van 18 cm breed bij de zuidelijke bouwmuur zijn voor de print ingekort. De twee aangrenzende muurlijnen zijn tot hun snijpunt doorgetrokken. Het oppervlakteverschil tussen de contouren bedraagt samen ongeveer 0,32 m² op 2.183,21 m². De buurpanden en het terrein blijven staan.

## Vorm en onderbouwing

De meetlijnen langs de drie middelste vleugels zijn 48,684 m aan het Singel en 48,727 m aan de Spuistraat. De generator bouwt in een assenstelsel langs het Singel en volgt aan de overkant de richting van de straat. De afgeschuinde hoeken, inspringende hoven, lage verbindingen, noordelijke aansluiting en smalle zuidelijke achterbouw volgen de BAG, de luchtfoto en de dakvlakken van 3D BAG. De gedeelde eindmuren blijven blind.

| Bouwdeel | Hoogte boven rekenpeil |
| --- | ---: |
| Lage daken in en tussen de hoven | circa 5,0 tot 13,7 m |
| Verspringende vleugeldaken | circa 19,16, 22,20 en 25,25 m |
| Middengang en dwarse dakstroken | 26,81 m |
| Brede zuidelijke dakopbouw | 29,83 m |
| Noordelijke dakopbouw met schuine schouders | 31,11 m |

De hoogten zijn afgelezen uit de LoD2.2-vlakken en getoetst aan AHN-dwarsprofielen. De smalle piek van 32,23 m uit het vorige model is niet als afzonderlijke spits teruggezet. De hoogste aaneengesloten dakzone in het AHN ligt rond 31 m. Vier afgeknotte zadelprofielen met verdikte ribben verbeelden de lichtstraat. De plaats van de knikken en de globale kaphoogten volgen de metingen. De doorsneden, ribverdeling en groepering van installaties zijn benaderingen.

## Gevels en vereenvoudigingen

De 17 raamassen en zeven vensterpeilen van de bestaande watergevel vormen het uitgangspunt. De drie middelste vleugels hebben elk vijf assen, de twee lagere verbindingen elk één. Op de hogere delen loopt het ritme een verdieping door. De schuine hoeken, zijwangen, hofgevels en hoge dakopbouwen hebben eigen kozijnen. De vensters liggen in twee stappen tot 0,38 m terug. De dubbele portalen liggen tot 0,78 m terug onder een schuin ondersteunde luifel.

De werkmap bevat een verticale luchtfoto. Schuine gevelbeelden ontbreken. Het gemeentelijke panorama uit het vorige ontwerp is alleen via de bestaande gevelmaten en bronvermelding gebruikt. De raamverdeling buiten de watergevel, de exacte plek van de entrees, de kozijnprofielen en de luifels zijn interpretaties. De doorgangen zijn als blinde portalen uitgevoerd omdat de vrije overspanning onder de bebouwing niet uit de gegevens blijkt. Raamroeden, opschriften, hekwerk, afzonderlijke leidingen en losse stoepobjecten zijn op deze schaal te fijn of onvoldoende te onderscheiden.

## Genereren en controle

Voer vanuit de projectmap beide opdrachten uit. De [generator](../../scripts/generate-spuistraat-134-amsterdam.mjs) bevat alle vaste invoer en gebruikt `writeLandmark` uit `efteling-kit.mjs`.

```sh
node scripts/generate-spuistraat-134-amsterdam.mjs
node scripts/generate-spuistraat-134-amsterdam.mjs --out reproduce
```

- De GLB is vanuit vier schuine richtingen vergeleken met de meegeleverde 3D BAG-reconstructie. De teruggeprojecteerde voet is gecontroleerd op de BAG en de luchtfoto.
- GLB en STL hebben dezelfde 30.186 driehoeken na omzetting van assen en voetpeil. Elke geometrische rand komt tweemaal in tegengestelde richting voor. Manifold geeft `NoError`, één deel en genus 0.
- De STL meet 46,17 × 106,78 × 31,66 mm. Buiten de voet is de grootste neerwaartse overhang 38,9° uit het verticaal. De smalle nokken en ribben zijn 0,94 mm breed. Ondiepe kozijnranden en gevelbanden zitten vast aan de massieve wand.
- Een digitale doorsnedecontrole om de 0,10 mm gaf 317 lagen met gesloten contouren. Bij een inwaartse verschuiving van 0,45 mm bleef van elke afzonderlijke contour een kern over. Er is geen fysieke proefprint gemaakt.
- De GLB, JSON en STL in `models` en `reproduce` zijn per bestand byte voor byte identiek.

## Bronnen

- [BAG via PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=121018.73,487350.44,121218.73,487550.44,EPSG:28992) voor pand, bouwjaar, gebruik en aansluitende perceelvormen.
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=121018.73,487350.44,121218.73,487550.44&WIDTH=1250&HEIGHT=1250&FORMAT=image/png) voor dakindeling, lichtstraat en installaties, met 0,16 m per pixel.
- [AHN DTM](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=121018.73,487350.44,121218.73,487550.44&WIDTH=400&HEIGHT=400) en [AHN DSM](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=121018.73,487350.44,121218.73,487550.44&WIDTH=400&HEIGHT=400) voor terrein en daken, met een raster van 0,5 m.
- [3D BAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165429). Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De dakvlakken zijn opnieuw opgebouwd en vereenvoudigd.
- [Gemeente Amsterdam, panorama van 16 juni 2025](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00337/equirectangular/panorama_4000.jpg), als bron van het eerdere gevelontwerp. Het beeld is niet opnieuw opgehaald.

