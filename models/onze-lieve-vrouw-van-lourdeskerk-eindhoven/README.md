# Onze-Lieve-Vrouw van Lourdeskerk (Eindhoven)

De laatneogotische kerk in Vlokhoven is in 1919–1920 gebouwd naar ontwerp van Wolter te Riele. Hendrik Willem Valk ontwierp de uitbreiding met een derde middenschiptravee en een toren, voltooid in 1932. De kerk is in 2015 aan de eredienst onttrokken. Na verbouwing is er in 2026 een sportschool geopend, op Vlokhovenseweg 43.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kerk`.
- De catalogus plaatst het model op RD (161708, 386986). De lokale X-as loopt van de toren naar het koor, 24,4° met de klok mee vanaf RD-oost.
- De binaire STL meet 43,43 × 38,76 × 26,86 mm op schaal 1:1000.

De kerk, aangebouwde pastorie met bijkeuken en serre, en de sacristie liggen binnen BAG-pand `0772100000321194` en zijn opgenomen. Het model gebruikt zes grondmonsters rondom de gevels en een vlakke voet 0,55 m onder het lokale nulpunt.

Genereer de bestanden met `node scripts/generate-onze-lieve-vrouw-van-lourdeskerk-eindhoven.mjs`.

## Bouwvorm en maten

De westtoren heeft een steil dwarszadeldak tussen tuitgevels en een ronde traptoren aan de zuidwestzijde. De hoofdentree en de grote vensters zijn blinde nissen. Het middenschip ligt onder een doorgaande kap met kleine dakkapellen en wordt geflankeerd door zijbeuken met lessenaarsdaken en steunberen. Het lagere koor sluit aan met een veelhoekige apsis, twee apsidiolen en de lage sacristie. Een kleine gemetselde klokkenstoel markeert de overgang tussen de nokken van het schip en het koor.

BAG en PDOK-luchtfoto bepalen de voetafdruk. De LoD2.2-kapvlakken en AHN-profielen geven een maaiveld rond NAP +17,18 m aan de straatkant, een kerknok rond +32,28 m en een torennok rond +43,49 m. Foto’s geven de vorm van de traptorenkap, de tuitgevels, de dakkapellen, de afzaten van steunberen, de blinde galm- en venstersparingen en de verhoudingen van deuren en pastorievensters. De aansluiting van enkele lage bouwdelen is op de schaal vereenvoudigd. Er zijn geen losse glasroeden, uurwijzers, antennes, windvanen of nokkruisen. De kleine gemetselde klokkenstoel is op schaal als gesloten bouwdeel uitgevoerd.

## Geometriecontrole

De generator controleert dat de omvang één gesloten, verbonden manifold vormt. Uitvoer `NoError`, genus 0 en 2410 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

Op de 3D-controlekaart zijn de toren, het schip, de koorsluiting en de verbonden pastorie op hun plek bekeken. De vier schuine renders zijn naast de standaardtegel en de beeldbronnen gelegd. Een preview-uitsnede van 200 × 200 mm op 1:1000 bevat het hele model. De gebouwmesh en de previewmesh zijn identiek met v3 en met ondersteuning uit. Beide exports bevatten nul steungroepen.

## Bronnen

- [Gemeentelijke monumentfiche Vlokhovenseweg 43, 45 en 45a](https://www.eindhoveninbeeld.nl/bestandsbeheer/files/Speciale%20onderwerpen/gem%20monumenten/Vlokhovenseweg%2043%2045%2045a.pdf) en [Brabants Historisch Informatie Centrum](https://www.bhic.nl/ontdekken/verhalen/de-o-l-vrouw-van-lourdeskerk-in-eindhoven) voor bouwgeschiedenis en sluiting.
- [Omgevingsvergunning van de gemeente](https://zoek.officielebekendmakingen.nl/gmb-2025-212254.html), [oplevering door Van Rijswijck](https://nl.linkedin.com/posts/aannemersbedrijf-van-rijswijck_aannemersbedrijfvanrijswijck-bouwbedrijf-activity-7442835295454187520-Czw2) en [huidige gebruiker](https://atmygymeindhoven.com/contact/) voor de herbestemming.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0772100000321194), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contouren en kapvlakken.
- [Toren vanaf de Vlokhovenseweg](https://commons.wikimedia.org/wiki/File:O.L._Vrouw_van_Lourdeskerk,_Vlokhovenseweg_Eindhoven.JPG), [noordzijde toren](https://eindhoveninbeeld.com/photodetail.php?id=16110) en [achterzijde](https://www.eindhoveninbeeld.com/photodetail.php?id=25115) voor buitengevels.
