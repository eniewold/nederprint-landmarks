# Singel 116 · nutsgebouw (Amsterdam)

Het vrijstaande nutsgebouw uit 1986 staat aan de waterkant tegenover het grachtenhuis met hetzelfde adres. Dit model vervangt uitsluitend `NL.IMBAG.Pand.0363100012180433`. Het grachtenhuis heeft een eigen BAG-nummer.

## Ligging en vorm

De oorsprong ligt op RD (121199,1965, 487700,520), in het midden van de BAG-contour van 3,91 × 3,844 m. De X-as van de GLB wijst naar het oosten. Het script volgt voor de zuidwestelijke deurgevel de richting van de BAG-zijde (3,236, −2,194). De terugvalhoogte van het maaiveld is 43,732 m in PDOK. Twee meetpunten liggen aan de uiteinden van het gebouw buiten het water. De voet steekt 1,15 m onder het maaiveld zodat hij onder het gemeten waterpeil van circa 42,913 m ligt.

De penanten op de vier hoeken omsluiten terugliggende gevelvlakken. Aan de zuidwestkant zitten de dubbele deur, een ventilatiestrook en een aanplakbord. De noordwest- en noordoostgevel hebben elk drie aanplakvakken. De uitspringende dakrand op 3,48 m en de opbouw op 4,01 m zijn gebaseerd op het AHN en de gemeentelijke panoramabeelden.

## Bronnen en aannames

De [BAG-contour](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items?bbox=121196,487697,121202,487704&bbox-crs=http://www.opengis.net/def/crs/EPSG/0/28992&f=json) is naast de PDOK-luchtfoto gelegd. De AHN-dakmetingen liggen rond NAP +4,31 m met het midden van de opbouw rond NAP +4,77 m. De indeling volgt de [deurzijde](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01358/equirectangular/panorama_4000.jpg), de [straatkant](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01356/equirectangular/panorama_4000.jpg) en de [noordoostkant](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01355/equirectangular/panorama_4000.jpg) op gemeentelijke panorama’s van 16 juni 2025.

Hoogten van de gevelvakken, dakoverstek en maat van de dakopbouw zijn benaderingen. De slecht zichtbare waterzijde heeft één rustig metselwerkvlak. Letters, posters, deurkrukken en lamellen zijn door hun kleine maat weggelaten. De nissen en de onderzijden van beide dakranden zijn afgeschuind voor de print.

## Genereren en controle

Met `node scripts/generate-singel-116-12180433-amsterdam.mjs` worden de GLB in meters, catalogus en losse STL opnieuw gemaakt.

| Bestand | Inhoud |
| --- | --- |
| `singel-116-12180433-amsterdam.glb` | Eén gesloten volume met Y omhoog |
| `singel-116-12180433-amsterdam.json` | RD-plaatsing, BAG-vervanging, bronnen en metingen |
| `singel-116-12180433-amsterdam-1-100.stl` | 59 × 58,8 × 51,6 mm op 1:100 met voet, 328 driehoeken |

Manifold gaf `NoError`, genus 0. De vier schuine aanzichten zijn vergeleken met de PDOK-reconstructie. De driehoeken van de GLB en STL laten buiten de onderkant geen overhang boven 45° zien. Bambu Studio verwerkte de STL zonder steunmateriaal bij een laaghoogte van 0,2 mm.
