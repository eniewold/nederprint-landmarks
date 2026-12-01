# Kloosterkerk Valkenburg

De franciscanessenkapel aan Oosterweg 1 dateert uit 1886. Het klooster waartegen ze gebouwd werd, dateert uit 1883. De hervormde gemeente nam de kapel in 1967 in gebruik. De kapel valt onder rijksmonument 507264. De voormalige kloostervleugel is tegenwoordig Hotel Kint.

## Positie en bouwdelen

Het model vervangt BAG-pand `0994100002018595`. Het nulpunt ligt op RD `(186594, 319643)` en de lokale lengteas draait 55,404° vanaf RD-oost naar noord. De bovenkant van het leien hoofddak ligt op NAP +88,49 m. Het laagste gemeten terreinpunt van de kapel ligt op NAP +71,34 m. De voet loopt nog 0,44 m onder dit peil door, zodat hij aansluit op het terrein van de kaart.

De BAG-grens deelt aan de noordoostkop 15,95 m met de hogere kloostervleugel. Hotel Kint heeft BAG-id `0994100002018280` en behoudt zijn eigen kaartgeometrie. De kapel sluit langs het hele raakvlak aan. De modelvoet dekt 99,998% van de BAG-contour en overlapt de kloostervoet nergens.

Het schilddak volgt drie gemeten dakvlakken. Het landmark voegt vijftien dakkapellen, de achtkantige dakruiter met vier spitsgeveltjes, het spitsboogritme aan beide lange gevels en de lage zijingang toe. De straatkop is vrijwel blind. De gevelplint loopt mee met het oplopende terrein. Het hoogste AHN-punt van de spits ligt op NAP +95,563 m. Van 1.381 bruikbare AHN-cellen binnen de BAG-contour valt 92,1% binnen 1 m van het modeloppervlak. Het mediane verschil is +0,027 m.

## Schattingen en vereenvoudiging

De dakkapelposities volgen de luchtfoto. Hun kapjes, de verhoudingen en dieptes van de vensters, de gevelankers en de geledingen van de dakruiter zijn op schuine foto's geschat. Loodslabben, beglazing, de losse topbol en enkele kleine ornamenten vervallen op 1:1000. Het puntje van de geïntegreerde leien spits eindigt op een vlak van circa 0,50 m breed in werkelijkheid om op printschaal te blijven lezen. De noordelijke foto toont de bouwvoeg en het hogere klooster. De gedeelde wand daarachter is door de aanbouw afgedekt.

## Bestanden en controle

De GLB bevat één gesloten volume van 7.554 driehoeken. Het model meet lokaal 23,790 × 16,322 × 24,663 mm op 1:1000. Op 1:100 meet het 237,90 × 163,22 × 246,63 mm. De volume- en 45°-toets slaagden op beide schalen. Beide STL's vragen volgens de exportalgoritmen V2 en V3 geen steun.

- `kloosterkerk-valkenburg.glb` en `kloosterkerk-valkenburg.json` voor de kaart.
- `kloosterkerk-valkenburg-1-1000.stl` voor de kaarten op maquetteformaat.
- `kloosterkerk-valkenburg-1-100.stl` voor controle op grotere schaal.
- Generator `scripts/generate-kloosterkerk-valkenburg.mjs`.

Vergelijk op de kaart de bouwvoeg met Hotel Kint, het dakkapelritme op de twee leien flanken en de hoge dakruiter boven de kapel. [Controlekaart](http://localhost:3000/kaart/50.86573/5.83596/200/1x1/0)

## Bronnen

- Aanwijzing en beschrijving van kapel, klooster en dak. [Rijksmonumentenregister 507264](https://monumentenregister.cultureelerfgoed.nl/monumenten/507264)
- Ingebruikname door de hervormde gemeente in 1967. [Protestantse Gemeente Maas-Heuvelland](https://www.maas-heuvelland.nl/uploads/klant174/files/Gemeenteprofiel%20Maas-Heuvelland%202019_vs%20%201_0.pdf#page=7)
- Gebruiksgeschiedenis en Hotel Kint. [Open Monumentendag](https://www.openmonumentendag.nl/monument/kloosterkerk-kapel-voormalig-franciscanessenklooster/)
- Schuine gevelbeelden vanuit west, zuid en noordwest, plus de noordelijke bouwvoeg en details van de dakruiter. [Commons west](https://commons.wikimedia.org/wiki/File:Valkenburg-Oosterweg_1_%286%29.JPG), [Commons zuid 2025](https://commons.wikimedia.org/wiki/File:2025_Kloosterkerk_%28Valkenburg%29_%283%29.jpg), [Commons noordwest 2025](https://commons.wikimedia.org/wiki/File:2025_Kloosterkerk_%28Valkenburg%29_%281%29.jpg), [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/valkenburg/kloosterkerk-kapel-voormalig-franciscanessenklooster)
- Contouren, gemeten dakvlakken, terreinhoogtes en dakkapelposities. [BAG](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0994100002018595), [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0), [PDOK Actueel Ortho HR](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

De Bambu P1S-slicer verwerkt het 1:1000-model met een 0,4mm-nozzle, 0,20mm-laaghoogte en steun uit in 123 lagen zonder waarschuwingen. De webshop-preview en 3MF bevatten het gehele kerkmodel op schaal 1:1000 zonder steun. De aansluiting op het aparte hotel is ook op de kaart bekeken. [Controlekaart](http://127.0.0.1:3000/kaart/rd/186593.87/319642.88/1:380/1x1/0.35)
