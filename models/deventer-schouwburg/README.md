# Deventer Schouwburg

De schouwburg aan Leeuwenbrug 2 opende in 1995. De twee zalen liggen achter de ronde glazen foyer tegenover het station. De hoge rechthoekige toneeltoren is vanaf de Gedempte Gracht zichtbaar. De gemeentelijke rapportage van november 2026 plaatst het project Podiumkunsten onder één dak nog in de verkenningsfase. Het model toont de bestaande schouwburg.

## Afbakening en plaatsing

- BAG-pand `NL.IMBAG.Pand.0150100000000604` is gekoppeld aan het actieve verblijfsobject van de schouwburg aan Leeuwenbrug 2. Het boven het maaiveld gebouwde volume blijft binnen de contour van dit gemengde BAG-pand van 2.980,62 m².
- `NL.IMBAG.Pand.0150100000059448` aan Keizerstraat 22G-1 is de afzonderlijk geregistreerde onderbouw met overige gebruiksfunctie. Appartementdocumentatie bevestigt dat de stallingsgarage van het aangrenzende complex ondergronds ligt. De projectie overlapt 575,70 m² met de schouwburg en 425,39 m² met het woon- en kantoorpand. PDOK toont de onderbouw als een afzonderlijke bovengrondse reconstructie van ongeveer 29,70 m hoog, over beide bovenliggende gebouwen heen. Daarom onderdrukt de kaartvervanging ook deze ID.
- Het actieve woon- en kantoorpand `NL.IMBAG.Pand.0150100000000617` van Keizerstraat 22, 28, 30, 32 en 34 behoudt zijn eigen PDOK-geometrie. De controle aan de Keizerstraatzijde laat zien dat het woonblok bij het aanpassen van de kaart aanwezig blijft.
- Het nulpunt is RD `207871, 474437`. De lokale x-as maakt 42,39° vanaf RD-oost en volgt de lange bouwassen. De mediaan van 37 AHN4-grondpunten langs de omliggende straten is 8,31 m NAP. Het ontwerp gebruikt 8,32 m NAP en een vlakke printvoet van 0,8125 m onder het nulpunt.

## Bouwvorm en controle

De BAG-contour levert de twee bogen en de terugliggende stukken van de voorgevel. Dakmetingen uit AHN4 en 3DBAG zijn gebruikt voor de glazen foyer rond 20,8 m NAP, de Grote Zaal rond 23,45 m NAP, de lagere zaalbouw, het toneelhuis rond 31,84 m NAP en de dienstvleugels. De hoogste AHN4-terugkaatsing van 32,98 m NAP komt van een klein object op de platte toneeltoren. AHN4 biedt dekking voor het dak.

De breedte en diepte van de glasnissen en de entrees, de kleine dakopstanden en de overgangen tussen enkele dienstvleugels zijn benaderd. Dunne dakranden zijn opgenomen in de dikte van de foyer. De afzonderlijke leidingen, installaties en gevelbelettering zijn op de afdrukschaal weggelaten.

Vier schuine renderaanzichten zijn beoordeeld naast de echte PDOK 3D Basisvoorziening en schuine foto’s. Een tweede vergelijking toont het behoud van de woonbovenbouw en het weglaten van het dubbele keldervolume. Het binaire STL meet 78,92 × 52,55 × 24,34 mm op 1:1000, met één gesloten schil. De exacte Float32-controle gaf 1.070 driehoeken, 1.605 randen met elk twee aangrenzende driehoeken, Eulergetal 2, nul collineaire driehoeken en nul vlakken met meer dan 45° overhang ten opzichte van de printverticaal boven de voet.

- [Kaartcontrole](http://localhost:3000/kaart/52.25565/6.16156/200/1x1/0)
- [Deventer Schouwburg en actuele programmering](https://deventerschouwburg.nl/)
- [Gemeentelijke verkenning Podiumkunsten onder één dak](https://deventer202602.bestuursrapportage.nl/p27054/podiumkunsten-onder-een-dak)
- [Vernieuwing foyer en entree door I'M Architecten](https://www.im-architecten.nl/project/schouwburg-deventer)
- [BAG van de schouwburg](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/8a5c1a9d-7b84-5670-904e-32a9421283ca)
- [BAG van de onderbouw](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/652dc881-73ad-5fed-bbf0-6e06d6c1bd85)
- [BAG van het afzonderlijke woon- en kantoorpand](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/bc0647de-fb62-58c2-93e9-770f7a0c2054)
- [Appartementdocumentatie met ondergrondse stallingsgarage](https://natuurlijkmakelaars.nl/wp-content/uploads/realworks/wonen/9.338.704/244871582.pdf#page=4)
- [3DBAG-dakmeting](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0150100000000604) en [AHN](https://www.ahn.nl/ahn-viewer)
- [Schuin aanzicht vanaf de Leeuwenbrug in De Stentor](https://www.destentor.nl/deventer/woontoren-die-hoger-is-dan-lebuinuskerk-zo-wil-deventer-woningnood-aanpakken~aa7602d8/) en [foyerfoto vanaf het stationsgebied](https://www.q-park.nl/nl-nl/parkeren/deventer/poi/deventer-schouwburg/)

Herbouwen met `node scripts/generate-deventer-schouwburg.mjs`.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 110 × 110 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
