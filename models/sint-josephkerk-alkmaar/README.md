# Sint-Josephkerk in Alkmaar

Neogotische kruisbasiliek bij de Nassaulaan en Kennemersingel, gebouwd naar ontwerp van Margry en Snickers en in gebruik genomen op 1 januari 1910. Het kerkgebouw is rijksmonument 524889. Na de herbestemming biedt het sinds 2023 ruimte aan negen woningen. De hoofdkappen, torens en historische bouwdelen zijn behouden. [Erfgoed Alkmaar](https://www.erfgoedalkmaar.nl/monumentenkaart/sint-josephkerk/) · [Rijksdienst voor het Cultureel Erfgoed](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/524889) · [Vink Bouw](https://www.vinkbouw.nl/projecten/joseph)

## Model

- `sint-josephkerk-alkmaar.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as wijst van het hoofdportaal naar het koor op 131,80° vanaf RD-Oost. De RD-oorsprong ligt op (111198, 516174) en het referentiemaaiveld ligt op NAP +0,84 m.
- `sint-josephkerk-alkmaar.json` bevat de plaatsing, negen terreinmonsters rond de kerk en het te vervangen BAG-pand `0361100000100424`. Daaronder vallen de vieringtoren, beide traptorens en de lage kerkelijke aanbouwen. De aansluitende pastorie valt onder het afzonderlijke BAG-pand `0361100000100425`.
- `sint-josephkerk-alkmaar-1-1000.stl` is uit hetzelfde gesloten volume geëxporteerd. De STL meet 49,11 × 27,70 × 31,38 mm op 1:1000 en begint op Z = 0 mm.

Maak de bestanden opnieuw met `node scripts/generate-sint-josephkerk-alkmaar.mjs` vanuit de hoofdmap van deze repository. Optioneel kan `--scale 2000` een STL op 1:2000 genereren.

## Bronnen en keuzes

De voet volgt de BAG-contour. De noklijnen en snijdende dakvlakken van het schip en dwarsschip, de lagere zijbeuken, de driezijdige koorsluiting en de daken van de lagere aanbouwen zijn uit AHN en BAG-3D afgeleid. De nok van het schip en dwarsschip ligt op NAP +19,73 m. De reconstructie is bij de vieringtoren en traptorens aangevuld met AHN-oppervlakcellen en foto’s. De hoogste cellen bij de drie spitsen liggen op NAP +31,72 m, +24,82 m en +24,34 m. [BAG-3D](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0361100000100424) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

Uit foto's zijn het portaal, de roosvensters en andere gevelnissen, de steunberen, de dakkapellen, de afmetingen van de spitsen en de acht topgeveltjes van de vieringtoren geschat. De lantaarn heeft blinde nissen. De terrasranden en twee balkonplaten zijn vereenvoudigd aan de hand van foto's na de verbouwing. De balkonplaten sluiten met een schuine onderkant aan op de gevel om steun te vermijden. Beeldhouwwerk, maaswerk, leuningen, klein lijstwerk en metalen kruisbekroningen zijn vanwege de schaal weggelaten. [Bouwhistorische beschrijving](https://www.monumenten.nl/monument/524889) · [Foto’s na herbestemming](https://www.dvua.nl/projecten/restauratie-en-herbestemming-st-josephkerk-alkmaar/)

## Controle

Vier schuine weergaven zijn vergeleken met de PDOK-gebouwtegel en referentiefoto's. De mesh vormt één volume met 4.420 driehoeken, een vlakke grondzijde en geen ondervlakken waarvoor de geometriecontrole bij 45° steun rapporteert.

[Controlekaart](http://localhost:3000/kaart/52.63128/4.74028/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.63128/4.74028/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 4420 driehoeken zonder steungroepen. De verbouwde kerk en de afzonderlijke pastorie staan op hun eigen plaats.
