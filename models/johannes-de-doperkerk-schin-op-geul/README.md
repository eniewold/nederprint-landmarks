# Johannes de Doperkerk (Oud-Valkenburg)

De kerk aan Oud Valkenburg 29 in de BAG-woonplaats Schin op Geul is rijksmonument 36816. De oudste delen gaan terug op een middeleeuws zaalkerkje. Johann Joseph Couven ontwierp het driezijdig gesloten koor in 1757. Bij de uitbreiding van de zijbeuken in het midden van de negentiende eeuw gingen die de westtoren deels omsluiten. De drie beuken liggen onder één zadeldak. [Parochie H. Johannes de Doper](https://kerkschinopgeul.nl/oud-valkenburg/) · [Heemkundevereniging Schin op Geul](https://heemkundesjin.nl/periodieken-pdf/3-bouwgeschiedenis_kerk_oud-valkenburg.pdf) · [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/oud-valkenburg/johannes-de-doper)

## Plaats en model

De kerk vervangt BAG-pand `NL.IMBAG.Pand.0994100002016897` van circa 330 m². De aangrenzende pastorie is 1,50 m van de kerk verwijderd en heeft een eigen BAG-pand. De lengte-as loopt van de westtoren naar het oostelijke koor. [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0994100002016897) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)

Het RD-anker ligt op X 187908 en Y 318448. De lengte-as wijst onder 5,29° naar het oosten. Gecontroleerde maaiveldpunten rondom de kerk liggen tussen 81,00 en 81,30 m NAP. De nok van het doorlopende schip- en koordak ligt rond 92,42 m NAP. Het tentdak van de westtoren reikt tot 99,04 m NAP, bij een maximale AHN-meting van 99,06 m NAP.

Het model omvat de westtoren met tentdak, drie traveeën per zijgevel van het schip, het koor met afzonderlijke dakvlakken, twee dakkapellen en de lage sacristie met mansardschilddak. Het portaal heeft een fronton. De galmnissen en klokreliëfs volgen hun verschillende posities per gevel.

## Geschat voor de afdruk

De maten van de gevelnissen, galmgaten, klokreliëfs, daklijsten en de dakkapelvormen zijn geschat uit de foto's. De lagere sacristiekap volgt de AHN-metingen en de knik en overstekken zijn ingetekend met grondfoto's. De onderkanten van de lijsten zijn afgeschuind voor de afdruk en de top van het tentdak is versimpeld. Loodwerk, metaal aan de dakpunten, graftekens en de afzonderlijke kerkhofmuur zijn weggelaten.

## Bestanden en controle

- De GLB is in meters met Y omhoog. De STL's liggen met de bodem op Z 0 en zijn in millimeters op 1:1000 en 1:100. Beide worden met het onderstaande commando gemaakt.
- Vier aanzichten vergeleken met de PDOK-reconstructie en grondfoto's. Voor de noord- en oostgevel zijn ook de foto's van Loek Tangel uit 1986 gebruikt. [Bronfoto's, waaronder RCE](https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk,_Oud-Valkenburg)
- Op 1.224 gezamenlijke AHN-cellen wijkt het model in 96,73% van de gevallen hoogstens 1 m af, tegenover 94,93% voor PDOK. De BAG-projectie dekt 99,98% van de contour en overlapt de pastorie nergens.
- Op 1:1000 meet de STL circa 32,27 × 14,62 × 18,54 mm. Het model vormt één gesloten volume met 2.268 driehoeken. De twee 45°-controles voegden op 1:1000 geen steun toe. Bambu Studio maakte 93 lagen met een nozzle van 0,4 mm en een laaghoogte van 0,2 mm zonder steun of waarschuwing. Op 1:100 registreerden de 45°-controles minder dan 0,009 mm³ extra rond het fronton. Het steilste ondervlak buiten de bodem meet 41,19° uit verticaal.
- De schakelaar voor landmarkmodellen vervangt de PDOK-kerk zichtbaar op het maaiveld. De pastorie blijft zichtbaar als een zelfstandig pand. [Controlekaart](http://127.0.0.1:3000/kaart/rd/187907.50/318448.46/1:380/1x1/0.37)
- De preview en 3MF van een uitsnede van 100 × 100 mm op 1:1000 bevatten de hele kerk, inclusief de top van de toren. De pastorie heeft nog steeds een eigen object. Er is geen afzonderlijk steunonderdeel.

## Genereren

```powershell
node scripts/generate-johannes-de-doperkerk-schin-op-geul.mjs
```
