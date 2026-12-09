# Domkerk (De Lier)

De laatgotische Domkerk, ook Joriskerk of Lierse Dom, staat aan de Hoofdstraat 51. De kern dateert uit de vijftiende eeuw. Na de brand van 1572 volgde een gefaseerde herbouw van koor, toren en schip. Kerk en toren hebben aparte rijksmonumentnummers 25879 en 25880. In de BAG delen ze pand 1783100000007630 met het aangrenzende oostelijke woonvolume. Het BAG-bouwjaar 1928 wijkt af van de beschreven bouwfasen.

## Plaatsing en bestanden

De lokale oorsprong ligt bij de westtoren op RD [76729, 443506,8]. De X-as loopt onder +7,25° naar het koor, langs de lange goten op de PDOK-luchtfoto en de BAG-voetafdruk. Het model gebruikt NAP −0,10 m als referentiemaaiveld. De kaart bemonstert het maaiveld op vijf punten vlak bij de buitenmuren. Het schip bereikt NAP +17,68 m, het koor +17,39 m en de borstwering van de toren +29,43 m.

- `domkerk-de-lier.glb` bevat één gesloten gebouwvolume in meters.
- `domkerk-de-lier.json` legt positie, oriëntatie en vervangend BAG-pand vast.
- `domkerk-de-lier-1-1000.stl` is de binaire printversie. Het gehele volume is 61,8 × 27,8 × 29,9 mm.
- `scripts/generate-domkerk-de-lier.mjs` genereert de bestanden uit vaste maten.

## Modelopbouw en schattingen

Doorlopende dakvlakken volgen de knik boven de zijbeuken, de nokken van schip en koor, de dwarskapjes en het veelhoekige koor. De zuidelijke entree, sacristie, het lage noordelijke bijgebouw en de aansluitende woning zijn afzonderlijke bouwdelen. De woning krijgt vereenvoudigde dakvlakken op de gemeten hoogte omdat de kaart haar samen met de kerk verbergt bij vervanging van het gedeelde pand-ID. De stompe westtoren heeft drie geledingen, steunberen, een borstwering en het aangebouwde traptorentje met spits.

De helling van de voet van de toren, de lijsten tussen de geledingen, de breedte en diepte van de blinde galm- en vensternissen, de positie van de wijzerplaten, de kap van het traptorentje en de portiek zijn uit foto’s benaderd. De kleinere dakvlakken van bijgebouwen en woning zijn uit AHN, luchtfoto en 3D BAG vereenvoudigd. Traceringen, galmlamellen, wijzers, loodnaden, baksteenornament, hekwerk op het torenplatform en kleine dorpels zijn smaller dan de printmaat en weggelaten.

## Controles

De generator controleert dat de kerk uit één gesloten manifold bestaat. De STL heeft genus 0 en 3392 driehoeken. De controle op vlakken die meer dan 45° neerwaarts wijzen vond boven de bodem geen vlak groter dan 0,01 m².

## Bronnen

- [Rijksmonument 25879](https://monumentenregister.cultureelerfgoed.nl/monumenten/25879) en [rijksmonument 25880](https://monumentenregister.cultureelerfgoed.nl/monumenten/25880)
- [Monumentaal Westland](https://www.monumentaalwestland.nl/monumenten/domkerk-en-toren/), [Kerkenvisie Westland, p. 52](https://api1.ibabs.eu/publicdownload.aspx?id=4a114329-bcc3-4a43-ae01-497ce13126be&site=Westland#page=105) en [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_De_Lier)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1783100000007630), [AHN Dataroom](https://www.ahn.nl/dataroom) en [PDOK Luchtfoto RGB](https://www.pdok.nl/introductie/-/article/pdok-luchtfoto-rgb-open-)

