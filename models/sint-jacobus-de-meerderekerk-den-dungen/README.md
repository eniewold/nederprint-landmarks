# Sint-Jacobus de Meerderekerk (Den Dungen)

De Sint-Jacobus de Meerderekerk aan het Heilig Hartplein bestaat uit het oudere priesterkoor, het laatgotische schip met lage dwarsarmen en de neogotische westtoren die in 1899 is toegevoegd. De twee zijkapellen van Cuypers dateren uit de twintigste eeuw. Het model toont de huidige buitenkant.

## Bestanden en plaatsing

De GLB bevat één gesloten gebouwvolume in meters en de STL is een binaire printversie op schaal 1:1000, in millimeters en met Z omhoog. De JSON legt het model op RD (153705, 408397). De lokale X-as volgt het schip van de westtoren naar het koor en de sacristie, 2,95 graden rechtsom vanaf RD-oost.

Het model vervangt BAG-pand 0845100000004607, inclusief de verbonden kapellen en sacristie. Het kerkhof en de naburige pastorie blijven zelfstandig zichtbaar. Acht punten kort buiten de kerk bemonsteren het maaiveld langs de gevels. De GLB loopt 0,42 m onder het bemonsterde maaiveld door. De STL heeft een vlakke bodem op z = 0 mm.

## Opbouw en maten

- Schip onder een doorlopend zadeldak, twee lagere afgeschuinde zijbeuken, de voormalige doopkapel aan de noordzijde van de toren en afzonderlijke zijportalen.
- Twee dwarsarmen met afgeschuinde uiteinden, eigen schildvlakken, spitsboogvensters en steunberen. Het priesterkoor heeft een lager eigen dak met een veelhoekige sluiting.
- Twee koorkapellen en drie opeenvolgende dwarsgevels aan de zuidkant. De oostelijke sacristie heeft een eigen schildkap en is via lage bouwdelen met het koor verbonden.
- Westtoren met een zuidelijke traptoren, portaal, spitsboognissen, drie galmgaten per gevel, vier klokgeveltjes, hoekpinakels en de achtzijdige leien naaldspits.

BAG en 3D BAG geven de contouren, lengterichting en onderscheiding van de hoofddaken. De AHN-dwarsprofielen en luchtfoto bevestigen de dakrichting, aansluitingen en de drie zuidelijke topgevels. Het maaiveld rond de kerk ligt volgens AHN tussen circa NAP +5,4 en +5,7 m. De modelnok van het schip ligt op NAP +28,02 m, die van het koor op +23,40 m, die van de transeptarmen op +23,12 m en die van de oostelijke sacristie op +17,02 m. De hoogste AHN-rastercel van de torenspits meet NAP +61,68 m. De acht doorlopende leien vlakken zijn naar NAP +62,00 m doorgetrokken. De STL meet 66,16 × 31,76 × 56,86 mm.

De torengeledingen, klokgeveltjes, pinakels, trapspits, dakruitjes, portalen en vensterreliëfs zijn in maat en verhouding uit de foto's geschat. Het glas-in-lood, het maaswerk, het beeld bij het portaal, de leien, de wijzers en de metalen kruisen en windvaan zijn kleiner dan de afdrukmaat. De balustrade is als massieve borstwering gemodelleerd. De vensters en galmgaten zijn blinde nissen met afgeschuinde overgangen voor de print.

## Controle

Genereer met node scripts/generate-sint-jacobus-de-meerderekerk-den-dungen.mjs. De generator bevestigt één gesloten volume met genus 0 en geen ondervlakken boven de voet die de grens van 45 graden overschrijden. Het model en de PDOK-gebouwtegel zijn uit noordwest, zuidwest, zuidoost en noordoost naast elkaar bekeken.

Op de controlekaart is het hele model bekeken, van de westtoren op het Heilig Hartplein tot het eigen schilddak van de oostelijke sacristie. De preview-export van een uitsnede van 200 × 200 mm op 1:1000 bevat de volledige kerk en vervangt het standaardpand. De gebouwmesh en de previewmesh zijn identiek met v3 en met ondersteuning uit. Beide exports bevatten nul steungroepen.

## Bronnen

- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0845100000004607) voor contouren en dakvlakken.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor maaiveld, dwarsprofielen, spits en dakaansluitingen.
- [Rijksmonumentenregister 14191](https://monumentenregister.cultureelerfgoed.nl/monumenten/14191) en [geschiedenis van de parochie Heilige Michaël](https://www.heiligemichael.nl/algemene-informatie/geschiedenis/) voor identificatie van de bouwdelen en bouwfasen.
- [RCE-noordwestgevel](https://commons.wikimedia.org/wiki/File:Overzicht_noordwestgevel_met_kerktoren_-_Den_Dungen_-_20347734_-_RCE.jpg), [RCE-zuidgevel](https://commons.wikimedia.org/wiki/File:Overzicht_zuidgevel_met_kerktoren_-_Den_Dungen_-_20347735_-_RCE.jpg), [BHIC/Henk Buijks, 2008](https://www.bhic.nl/ontdekken/verhalen/de-h-jacobuskerk-in-den-dungen) en [Kees Wittenbols, 2014](https://www.breda-en-omgeving.nl/fotos-den-dungen-deel-1.htm), gebruikt als visuele referentie.
