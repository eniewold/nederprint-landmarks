# Het Speelhuis (Helmond)

Het Speelhuis speelt sinds 2013 in de voormalige Onze-Lieve-Vrouwekerk. De neobyzantijnse driebeukige kruisbasiliek van Albert en Jos Margry werd in fasen gebouwd. Kerkdelen kwamen in 1915 gereed en het gebouw werd in 1928 voltooid. De historische vieringkoepel, de ongelijke westtorens en de twee kleinere koortorens bepalen het silhouet. Het glazen paviljoen van Van Dongen en Koschuch opende in 2018 met een foyer, twee kleinere zalen en een laad- en losvolume. De bouwbron en de doorsnede tonen het lage dak van deze theateruitbreiding. De hoge toren is onderdeel van de voormalige kerk. Bij de vernieuwing van 2026 kreeg de theaterzaal nieuwe stoelen.

## Afbakening en plaatsing

- Het enige te vervangen pand is `NL.IMBAG.Pand.0794100000395945`. Dit BAG-pand van 2.839,38 m² omvat zowel de kerk als het paviljoen. Het actuele verblijfsobject aan Speelhuisplein 2 is in gebruik met een bijeenkomstfunctie. De voormalige registratie aan Wilhelminalaan 18 is ingetrokken. De kerk is rijksmonument 513034 binnen complex 513032.
- De aanliggende pastorie aan Wilhelminalaan 16 is een afzonderlijk BAG-pand met een actieve kantoorfunctie, `NL.IMBAG.Pand.0794100000395388`, en rijksmonument 513033. Haar BAG-contour heeft geen oppervlakteoverlap met het theaterpand. Zij behoudt haar normale kaartweergave.
- Het modelnulpunt is RD `173153, 387800`. De lokale x-as maakt −18,36° met RD-oost en loopt langs de kerknok naar het koor. De mediaan van 37 AHN5-grondpunten is 18,36 m NAP. Het ontwerp gebruikt 18,29 m NAP voor de aansluiting langs de lager liggende oude westgevel en de hogere pleinzijde. De printvoet ligt 0,875 m onder dit nulpunt.

## Bouwvorm en controle

Het model gebruikt doorlopende langsprofielen voor schip en koor, halfronde sluitingen van koor en zijarmen, en doorlopende kapvlakken rond de vieringkoepel, de lantaarn en de torenhelmen. Het paviljoen heeft een vrijwel vlak dak op 23,13 m NAP en een terugliggende glasgevel. De schuine onderkant van de dakrand volgt de doorsnede met een beperkte uitkraging voor 1:1000. Glasstroken en historische rondbogen zijn weergegeven als ondiepe nissen.

De hoofdhelm en lantaarn zijn in AHN en op de architectuurdoorsnede vergeleken. De hoofdhelm met vereenvoudigde top bereikt 68,43 m NAP. De AHN5-piek van 71,072 m NAP ligt bij de dunne bekroning boven de helm. Kruis, weerhaan en de dunste roeden zijn op deze schaal weggelaten. De hoogtes bij de twee koortorentjes, de bladverdeling van de koepel, de steunberen, de nisdieptes en de exacte vorm van de daktrim zijn benaderd.

Vier schuine renderaanzichten zijn beoordeeld naast de echte PDOK 3D Basisvoorziening, schuine foto’s en de architectuurdoorsnede. De binaire STL meet 68,38 × 47,58 × 51,01 mm op 1:1000. Ze bestaat uit één gesloten schil. De exacte Float32-controle gaf 4.304 driehoeken, 6.456 randen met elk twee aangrenzende driehoeken, Eulergetal 2, nul collineaire driehoeken en nul vlakken met meer dan 45° overhang ten opzichte van de printverticaal boven de voet.

- [Kaartcontrole](http://localhost:3000/kaart/51.47885/5.64872/200/1x1/0)
- [Rijksmonument kerk](https://monumentenregister.cultureelerfgoed.nl/monumenten/513034) en [rijksmonument pastorie](https://monumentenregister.cultureelerfgoed.nl/monumenten/513033)
- [Het theater over de glazen uitbreiding](https://theaterspeelhuis.nl/over-ons/karakteristieke-locatie)
- [Architectuurdoorsnede en projectfoto’s](https://koschuch.com/projects/a-project/)
- [Werkzaamheden aan paviljoen en laad- en losdok](https://www.aarts-bouw.nl/projecten/renovatieuitbreiding-speelhuis-helmond/)
- [Vernieuwing van theaterzaal in 2026](https://www.omroepbrabant.nl/nieuws/6026268/nieuwe-stoelen-voor-het-speelhuis-in-helmond)
- [BAG van kerk en paviljoen](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/4fca736b-7de4-5db4-8c92-556a5caab802) en [BAG van de afzonderlijke pastorie](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/af37ee0c-e0ab-5117-a248-6e0e2b0b5a48)
- [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0794100000395945) en [AHN](https://www.ahn.nl/ahn-viewer)

Herbouwen met `node scripts/generate-het-speelhuis-helmond.mjs`.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 110 × 110 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
