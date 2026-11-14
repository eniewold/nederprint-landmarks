# Sint-Nicolaaskerk (Sint Nicolaasga)

Vereenvoudigde neogotische kruisbasiliek uit 1885-1887 van J.D. van der Weide aan de Kerkstraat (rijksmonument 13252). Het model is opgebouwd uit dakvlakken (planvergelijkingen), prisma's en omhulsels, niet uit hoogtelagen.

## Bestanden en plaatsing

- `sint-nicolaaskerk-sint-nicolaasga.glb`: model in meters, glTF Y omhoog, node `building:kerk`.
- `sint-nicolaaskerk-sint-nicolaasga.json`: catalogusgegevens. Oorsprong RD (179027,698; 548542,178) op de viering; +X loopt langs de as naar het koor (15,8 graden linksom van oost), +Y naar het noorden. Het model vervangt BAG-pand 0051100001235469 en heeft eigen `groundSamplePoints` rondom de gevels.
- `sint-nicolaaskerk-sint-nicolaasga-1-1000.stl` en `-1-100.stl`: gesloten printmodel zonder grondplaat.
- Generator: `scripts/generate-sint-nicolaaskerk-sint-nicolaasga.mjs`.

## Onderdelen en maten

Maaiveld NAP +1,25 m (AHN dtm_05m). Schip, dwarsschip en koor hebben zadeldaken van 58 graden met goot NAP +16,4 en nok +23,9 m (3D BAG LoD2.2 en AHN-DSM); het koor sluit driezijdig met schilden van 61 graden. De zijbeuken en de kapellen naast het koor hebben lessenaarsdaken van 28 graden met goot +9,0 m. De westtoren heeft een onderste geleding tot +25,0 m met haakse steunberen op de westhoeken, een smallere klokkengeleding tot de balustrade op +35,5 m, vier pinakels tot +38,7 m en een achtkantige naaldspits tot +60,0 m met vier dakvensters aan de voet en vier kleine halverwege. Verder: de ronde traptoren tegen de zuidgevel van de toren met achtkantig spits dak, de doopkapel in de noordwesthoek met tentdak, de sacristie met zadeldak (nok +7,55 m) en de platte gang aan de zuidzijde, het portaal voor het noordtransept, een schoorsteen naast het koor, steunberen langs zijbeuken, transept en koorsluiting, en vier dakkapellen per schiphelling en twee per koorhelling. Roosvensters (westgevel toren en beide transeptgevels), lichtbeuk- en zijbeukvensters, galmgaten, de blinde lancetten van de toren en de portalen zijn blinde nissen van 0,35 tot 0,5 m.

## Geschat en weggelaten

Hoogtes komen uit AHN en 3D BAG; de spitspunt is het hoogste AHN-punt (NAP +59,7 m) afgerond naar +60,0 m. Geschat uit foto's: de plaats en hoogte van de traptoren (top van de cilinder uit het AHN, de spits uit foto's), de maten van de dakvensters in de spits, de steunberen, vensters en portalen, de hoogte van de schoorsteen (uit het AHN, de vorm niet gecontroleerd) en de dakkapellen. De balustrades zijn dicht uitgevoerd. Weggelaten omdat ze kleiner zijn dan 0,9 m: de kruisen op spits en gevels, pinakeltjes op de transeptgevels, maaswerk, de wijzerplaten, het hekwerk en het Mariabeeld.

## Controle en bronnen

Eén gesloten onderdeel met genus 0; volume 13 868 m³ (3D BAG LoD2.2: 13 904 m³). Op 1:1000 met overhangsteun van 45 graden komt er vrijwel niets bij. Vergeleken met schuine foto's van alle kanten en met de PDOK-reconstructie in een export op 1:1000.

- [Rijksmonumentenregister 13252](https://monumentenregister.cultureelerfgoed.nl/monumenten/13252)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0051100001235469)
- [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0)
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Foto's op Wikimedia Commons](https://commons.wikimedia.org/w/index.php?search=Sint+Nicolaasga+Nicolaaskerk&title=Special:MediaSearch&type=image)
