# Rijksmuseum Amsterdam

Het model volgt het hoofdgebouw aan de Stadhouderskade, de aanbouw aan de westzijde en het Aziatisch Paviljoen. De Philipsvleugel is een afzonderlijk pand en ligt buiten dit model.

## Reproductie

Voer vanuit de repository `node scripts/generate-rijksmuseum-amsterdam.mjs` uit. Het script bevat de afgeleide maatvoering in meters. De generator schrijft de catalogus `rijksmuseum-amsterdam.json`, de kaartgeometrie `rijksmuseum-amsterdam.glb` en het printbestand `rijksmuseum-amsterdam-1-1000.stl`. Voor een andere uitvoermap of schaal zijn `--out` en `--scale` beschikbaar.

## Plaatsing en vorm

- RD-oorsprong (120805,02746 m, 485905,78595 m) op de as van de Passage. De lokale X-as volgt de noordelijke nokken naar het zuidoosten, onder −39,97° ten opzichte van RD-oost. Y wijst naar de Stadhouderskade.
- De hoofdgevel is ongeveer 138 m breed. De afstand tussen de torenassen is 30,74 m. De hoogste spits ligt circa 62 m boven de straat. De grondpunten volgen het terrein langs de oostgevel. De voet zakt 0,45 m in het terrein.
- Voor het hoofdgebouw vervangt de kaart BAG-pand 0363100012237298. PDOK toont op het Aziatisch Paviljoen een tweede volume van circa 7,39 m hoog onder 0363100012241554. Beide identificaties zijn opgenomen om dubbele bebouwing te voorkomen. Alleen de bovengrondse delen zijn gemodelleerd.
- De vier poorten aan de stadszijde geven toegang tot de open Passage. De middenbeuk verbreedt achter de gevel. Pijlers en dwarsgewelven verbinden de zijbeuken. Aan de zuidkant komen drie openingen uit onder de uitbouw. De voorhal, traptorens, klok, dakkapellen, hoge hoekpaviljoens, eregalerij, geribde glasdaken en schuine dakvlakken van het paviljoen hebben hun eigen maatvoering.
- De ronde bogen zijn in de doorritten spits toegesneden om zonder steunmateriaal te kunnen printen. Beeldhouwwerk, maaswerk en galerijen zijn vereenvoudigd tot geleding en reliëf. De smalle spitsen zijn verdikt en afgeknot. De indeling van enkele ramen aan de tuinzijde is geschat waar bomen en overbelichting het zicht belemmeren.

## Controle

Vier schuine aanzichten van de GLB zijn vergeleken met de PDOK-bebouwing, de luchtfoto en de gemeentelijke panorama’s. Het voetvlak beslaat 8.312 m² en overlapt 8.207 van de 8.239 m² van de bovengrondse BGT-contour. De afwijking zit vooral bij de vereenvoudigde pijlers en de portieken.

GLB en STL bevatten ieder één gesloten geheel van 17.854 driehoeken. Elk van de 26.781 randen komt tweemaal voor. Er zijn geen driehoeken zonder oppervlakte of vrije overhangen steiler dan 45° uit het lood. Het STL meet op 1:1000 circa 138,5 × 123,0 × 62,5 mm. Bambu Studio heeft dit bestand zonder fout gesliced.

## Bronnen

De catalogus bevat de volledige URL’s per beeld en gegevensdienst.

- [BAG](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand) en [BGT](https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand) voor de contouren, aanbouwen en onderdoorgangen.
- [3DBAG hoofdgebouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012237298) en [3DBAG paviljoen](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012241554) voor de controle van de opbouw.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de knik-, goot- en noklijnen en de plaats van de torens.
- Panorama’s van de gemeente Amsterdam uit 2025 (CC0), waaronder de [stadszijde](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_08-09-56_01369/equirectangular/panorama_4000.jpg), de [tuinzijde](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_08-09-56_01388/equirectangular/panorama_4000.jpg) en de [Passage](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_08-09-56_01384/equirectangular/panorama_4000.jpg).
