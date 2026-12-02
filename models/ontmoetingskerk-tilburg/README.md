# Ontmoetingskerk in Tilburg

De Nederlandse Gereformeerde Ontmoetingskerk gebruikt het pand aan Diederikdreef 14. Het BAG dateert het gebouw op 1917. De gemeente Tilburg beschrijft Diederikdreef 14–18 als een deel van het voormalige Enneking-fabriekscomplex dat later voor onderwijs is gebruikt. De identiteit en het huidige gebruik van nummer 14 zijn bevestigd door de kerk zelf. [Ontmoetingskerk Tilburg](https://www.ontmoetingskerktilburg.nl/over-ons) · [Nederlandse Gereformeerde Kerken](https://ngk.nl/kerken/ngk-tilburg-ontmoetingskerk/) · [Gemeentelijke plantoelichting](https://www.yumpu.com/nl/document/view/19188258/gemeente-tilburg-ruimtelijkeplannennl/14)

## Modelbestanden

- `ontmoetingskerk-tilburg.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as volgt de lange gevel naar het noordoosten op 42,15° vanaf RD-Oost. De RD-oorsprong ligt op (133511, 398190) op NAP +13,50 m.
- `ontmoetingskerk-tilburg.json` bevat tien terreinmonsters rond de kerk en het ene te vervangen BAG-pand `0855100000019077`. Bij de locatie liggen afzonderlijk geregistreerde omliggende gebouwen.
- `ontmoetingskerk-tilburg-1-1000.stl` is hetzelfde gesloten volume op 1:1000, met bodem op Z = 0 mm.

Genereer de bestanden vanuit deze repository met `node scripts/generate-ontmoetingskerk-tilburg.mjs`. De optie `--scale 2000` maakt een STL op 1:2000.

## Bronnen en keuzes

De voetafdruk komt uit BAG en de PDOK-luchtfoto. AHN en de dakvlakken van 3D BAG geven de hoogte van het hoofdvolume op NAP +20,63 m en van de lage noordwestelijke aanbouw op NAP +16,17 m. De luchtfoto toont vijf paneelstroken op het brede dakdeel. De AHN-piek op NAP +21,46 m valt op een kleine dakopstand die ook op de luchtfoto zichtbaar is. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000019077) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

Uit de schuine foto van de kerkgemeente zijn de plaats, breedte en diepte van de entree, vensteromlijstingen, ronde bovenlichten en kroonlijst geschat. Een enkele schuine gevelopname was bruikbaar. De andere zijden volgen de luchtfoto, de BAG-omtrek en de PDOK-tegel. Paneelranden en plattegrond zijn vereenvoudigd voor de schaal. Fijne kozijnen en gevelletters zijn weggelaten. [Schuine gevelopname](https://www.ontmoetingskerktilburg.nl/over-ons)

## Controle

Vier schuine modelaanzichten zijn vergeleken met de PDOK-gebouwtegel, de actuele luchtfoto en de beschikbare gevelopname. De gesloten STL meet 27,49 × 11,22 × 8,46 mm op 1:1000, bestaat uit één volume met 770 driehoeken en heeft volgens de 45°-geometriecontrole geen ondervlakken die om steun vragen.

[Controlekaart](http://localhost:3000/kaart/51.57223/5.07722/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.57223/5.07722/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 770 driehoeken zonder steungroepen.
