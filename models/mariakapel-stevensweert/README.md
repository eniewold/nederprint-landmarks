# Mariakapel (Stevensweert)

De kapel van Onze-Lieve-Vrouw van Altijddurende Bijstand aan de Brandt in Stevensweert werd in 1915 gebouwd. De gemeente Maasgouw vermeldt haar als gemeentelijk monument. Het model omvat de bakstenen puntgevel, de hoeklisenen, de toegang met een lage segmentboog en latei, het kleine beeldnisje, het leien zadeldak, de vierkante dakruiter en het driezijdig gesloten koor met spitsboogvensters op de schuine wanden.

## Bestanden en plaatsing

- `mariakapel-stevensweert.glb` bevat één gesloten `building:kapel`-volume in meters.
- `mariakapel-stevensweert.json` bevat het catalogusitem en vervangt BAG-pand `1641100001088559`.
- De binaire STL-bestanden zijn in millimeters en liggen vlak op Z = 0. Ze zijn beschikbaar op 1:100 en 1:1000.

De oorsprong ligt op RD 188185, 349841. De lokale X-as volgt het schip van het koor naar de voorgevel, 27,00° linksom vanaf RD-oost. De BAG-voetafdruk meet 32,315 m². De modelvoet ligt op +23,53 m NAP. Het grondanker van +24,03 m NAP volgt uit de AHN-terreinmetingen en de kaart neemt het laagste van vier bemonsterde punten naast de kapel. In de PDOK-terreindriehoeken ligt dat punt rond +68,798 m ellipsoïdaal, oftewel +24,016 m NAP na hoogte-ijking aan het dak.

## Maten, schattingen en weglatingen

De BAG bepaalt de oriëntatie en de drie koorwanden. Het zadeldak en het achterschild volgen drie planvergelijkingen uit 3D BAG LoD2.2, met een nominale goot van +27,71 m NAP en een voorste nok rond +30,09 m NAP. De 39 AHN-cellen die bij het meetbare dak liggen, wijken alle minder dan 1 m af. In 90 cellen meet het DSM waarden meer dan 0,65 m boven de hoofddakvlakken. De luchtfoto toont daar een boomkroon boven de kapel. De AHN-dakvergelijking beperkt zich daarom tot de 39 meetbare cellen, met drie overgangscellen aan de rand van het gebouw buiten die vergelijking.

De dakruiter ontbreekt in de kaartreconstructie. De positie, voet van het vierkante leien tentdak en top op circa +31,98 m NAP zijn geschat uit de gedateerde voor- en schuine foto’s tegen de bekende gevelbreedte en nokhoogte. De dorpel, hoeklisenen, latei en beeldnis zijn op dezelfde manier ingemeten. De twee spitsboogvensters aan het koor zijn zichtbaar op de interieurfoto. Hun buitenmaat en diepte zijn geschat met de BAG als schaal. De rechte sluitwand is als blind gemodelleerd. Op de interieurfoto is daar een ruwbouwnis te zien. Directe buitenfoto’s tonen het front en de zuidelijke zijwand. Voor achter- en noordzijde geven de BAG-grondslag, de PDOK-luchtfoto en het interieurbeeld de gedocumenteerde vorm.

De klokkenstoel heeft vier blinde uitsparingen voor de vier zichtbare zijden. De dunne houten staanders, klok, ijzeren spitskruis, gevelbeeldje en fijne baksteen- en raamdetails zijn op schaal vereenvoudigd of weggelaten. De laatste doorsnede van de spits is ongeveer 0,44 mm breed op 1:1000.

## Controle

De oorspronkelijke kaartreconstructie bestaat uit 38 driehoeken. Het nieuwe model heeft een gesloten manifold met genus 0 en dekt de volledige BAG-projectie. De dichtstbijzijnde andere BAG-voetafdruk blijft op circa 8,31 m. De schuine vergelijkingen tonen aan de straatkant de dakruiter, toegang, hoeklisenen en beeldnis, aan de achterzijde de driezijdige koorsluiting met spitsboogvensters. Bij 45° heeft de 1:1000-STL geen te steile ondervlakken. De V3-exportcontrole voegt geen steunvolume toe. V2 voegt circa 0,059 mm³ rond de klokkenstoel toe, ongeveer 0,03% van het kapelvolume op 1:1000.

Op de controlekaart is de vierkante dakruiter zichtbaar met de landmarkoptie ingeschakeld. De standaard V3-export op 1:1000 bevat precies één kapelobject zonder steun binnen de uitsnede van 100 × 100 mm. Bambu Studio maakte 42 lagen van 0,20 mm met een nozzle van 0,4 mm zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/188185.57/349840.21/1:380/1x1/0.37)

## Bronnen

- [Gemeente Maasgouw – Monumenten en beeldbepalende panden](https://www.gemeentemaasgouw.nl/monumenten-in-maasgouw)
- [Monumenten in Nederland. Limburg – Stevensweert](https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0155.php)
- [Wikimedia Commons – Mariakapel (Brandt), buitenzijde](https://commons.wikimedia.org/wiki/File:Stevensweert_(Maasgouw)_Brandt,_kapel_OLV_van_Brandt_exterieur.JPG)
- [Stichting Kruisen en Kapellen in Limburg, nr. 67 – voorgevel](https://www.kruisenenkapellenlimburg.nl/files/3847/k%26k-nummer%2B67.pdf#page=5)
- [Stichting Kruisen en Kapellen in Limburg, nr. 69 – interieur](https://www.kruisenenkapellenlimburg.nl/files/3843/k%26k-nummer%2B69.pdf#page=20)
- [Stichting Kruisen en Kapellen in Limburg, nr. 82 – voorgevel en geschiedenis](https://www.kruisenenkapellenlimburg.nl/files/3820/k%26k-nummer%2B82.pdf#page=20)
- [PDOK BAG – pand 1641100001088559](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/1641100001088559)
- [3D BAG – LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001088559)
- [AHN – DSM en DTM op 0,5 m](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0)
- [PDOK – actuele hoogresolutie-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
