# Sint-Antonius van Paduakerk (Oosterhout)

Deze bakstenen kruiskerk aan Sint-Vincentiusstraat 113 is een gemeentelijk monument. Pierre Cuypers ontwierp het gebouw. De bouw startte in 1907, de kerk is op 13 mei 1908 ingewijd en de westtoren werd in 1959 voltooid. Na de sluiting in 2016 kreeg de kerk een culturele bestemming. Sinds mei 2025 is hier MOYA gevestigd.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kerk`.
- De catalogus plaatst het model op RD (119136, 405935). De lokale X-as loopt van het straatfront naar het koor, 49,80° tegen de klok in vanaf RD-oost.
- De binaire STL meet 54,71 × 32,15 × 37,78 mm op schaal 1:1000.

De kerk met lage aansluitende bouwdelen vervangt BAG-pand `0826100000003557`. De voormalige pastorie en het vrijstaande Antoniushuis De Vinder vallen binnen afzonderlijke BAG-contouren. Negen AHN-grondmonsters liggen langs en rondom de kerk, op ongeveer NAP +5,8 tot +5,95 m. Het model heeft een lokale referentie van NAP +5,85 m, een vlakke voet 0,55 m daaronder en een maaiveldcorrectie van −0,08 m.

Genereer de bestanden met `node scripts/generate-sint-antonius-van-paduakerk-oosterhout.mjs`.

## Bouwvorm en maten

Het portaal en de ronde kapel staan voor het schip. De toren ernaast heeft twee kruisende zadeldaken, vier klokgevels en geschakelde galmnissen. De dwarsarmen kruisen de langskappen bij de hoge, uitlopende achtkante vieringsruiter. Het koor heeft een veelhoekige sluiting met hoge vensters en steunberen. De platte ingangen en lage nevenruimtes sluiten aan op de hoofdvorm.

De BAG-contour van de gebruikte 3D BAG-versie beslaat 1247,89 m². De posities en dakvlakken zijn gemeten in 3D BAG en gecontroleerd op de PDOK-luchtfoto. De scheepsnok ligt rond NAP +26,34 m. De vier klokgevels eindigen rond +35,2 m. Het hoogste AHN-cluster op de vieringsruiter ligt rond +43,08 m. De vieringsruiter is uit foto's en hoogtebeelden opgebouwd, inclusief de uitlopende voet, achthoekige lantaarn en naald. De geleding van de lantaarn, dieptes van de vensters, steunberen en kleine aansluitingen van het dak zijn deels geschat. Slanke windvanen, wijzers, kleine dakkapellen, baksteendetails en maaswerk zijn op deze schaal weggelaten.

## Geometriecontrole

De generator meldt `NoError`, één gesloten volume, genus 0 en 3420 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

## Bronnen

- [Kerkenvisie gemeente Oosterhout](https://www.oosterhout.nl/fileadmin/user_upload/Kerkenvisie_Oosterhout_2024_definitief.pdf#page=14), [gemeentelijke monumentenlijst](https://lokaleregelgeving.overheid.nl/CVDR744872) en [MOYA](https://www.moya.museum/contact/) voor bouwgeschiedenis, status en huidig gebruik.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0826100000003557), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0) voor contour, oriëntatie en hoogten.
- [Gevelbeelden op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Antoniuskerk_(Oosterhout)) en [straatbeeld van Frans van de Pol bij het BHIC](https://www.bhic.nl/ontdekken/verhalen/rk-kerken-in-oosterhout) voor torens, portaal, vensters en kapel.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.64112/4.86909/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 3420 driehoeken zonder steungroepen. Op de kaart blijft De Vinder als afzonderlijk pand zichtbaar.
