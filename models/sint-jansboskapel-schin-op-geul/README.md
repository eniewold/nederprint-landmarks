# Sint-Jansboskapel (Oud-Valkenburg)

De mergelstenen veldkapel staat bij de splitsing van de Sint Jansbosweg en de Kapelkesveldweg. Bewoners van kasteel Genhoes lieten de kapel omstreeks 1915 bouwen. Mogelijk stond op dezelfde plek al een negentiende-eeuwse voorganger. De naam Genhoeskapel verwijst naar de opdrachtgevers. [Natuurmonumenten](https://www.natuurmonumenten.nl/natuurgebieden/genhoes/monumenten/sint-jansboskapel) · [Analyse Landgoed Genhoes](https://www.valkenburg.nl/data/downloadables/4/3/7/landgoed-genhoes-analyse-rapport.pdf#page=57)

## Plaats en model

De kapel vervangt BAG-pand `NL.IMBAG.Pand.0994100002017653`. De grondvorm komt uit BAG en de dak- en maaiveldhoogtes uit AHN en 3D BAG. [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0994100002017653) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)

De voetafdruk beslaat 6,44 m². Het RD-anker ligt op X 187682 en Y 318292, op 79,63 m NAP. De lengte-as wijst onder −152,4° van de oostnoordoostelijke ingang naar de westzuidwestelijke achtergevel. De nok van het pannendak ligt rond 83,73 m NAP en sluit aan op twee verhoogde kopgevels.

PDOK toont een rechthoek met een zadeldak. Het model voegt het diepe spitsboogportaal, de natuurstenen drempel, de twee hoekpinakels, het vierpas, de hogels langs de topgevel en de smalle spitsboogvensters toe. De achtergevel is blind. De onderste strook van de achterwand ligt op foto's achter een lage haag. [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/oud-valkenburg/st-jansboskapel) · [Bronfoto's](https://commons.wikimedia.org/wiki/Category:Sint-Jansboskapel)

## Geschat voor de afdruk

De diepte en maten van het portaal, de drempel en de raamnissen volgen de foto's. De hogels en het vierpas zijn vereenvoudigd. De pinakels en de voet van het kruis zijn verdikt voor de afdruk. Het portaal is als diepe nis met een gesloten, zelfdragende achterkant uitgevoerd. Het kruis, het ijzeren hek, de bloemreliëfs op de kleine voorstijlen en de losse inrichting ontbreken.

## Bestanden en controle

- De GLB is in meters met Y omhoog. De STL's liggen met de bodem op Z 0 en zijn in millimeters op 1:1000 en 1:100.
- Vier schuine aanzichten vergeleken met de PDOK-reconstructie en grondfoto's. De projectie dekt de volledige BAG-contour. Alle 23 gebruikte AHN-meetpunten liggen binnen 2 m. Aan de portaalrand en de pinakels vergelijkt het raster op enkele punten verschillende delen van de gevel.
- Op 1:1000 meet de STL circa 3,18 × 2,52 × 4,97 mm. De kapel vormt één gesloten volume met 1.114 driehoeken. De twee 45°-controles voegden op beide schalen 0 mm³ steun toe. Bambu Studio maakte 25 lagen op 1:1000 met een nozzle van 0,4 mm en een laaghoogte van 0,2 mm zonder steun of waarschuwing.
- Op de kaart staat de kapel op het maaiveld bij de splitsing. De schakelaar vervangt het eenvoudige PDOK-volume door het model met portaal en pinakels. [Controlekaart](http://127.0.0.1:3000/kaart/rd/187682.44/318292.39/1:380/1x1/0.36)
- De preview en 3MF bevatten de volledige kapel en haar top in een uitsnede van 100 × 100 mm op 1:1000. Er is geen afzonderlijk steunonderdeel.

## Genereren

```powershell
node scripts/generate-sint-jansboskapel-schin-op-geul.mjs
```
