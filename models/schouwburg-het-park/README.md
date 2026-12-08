# Schouwburg Het Park (Hoorn)

Schouwburg en Congrescentrum Het Park aan de Westerdijk is ontworpen door Alberts & Van Huut en opende op 25 juni 2004. De Hamletzaal en Othellozaal zijn als afzonderlijke gebogen bouwdelen herkenbaar. De grote toneeltoren, de glazen foyer aan het Markermeer en de cafévleugel aan de stadszijde bepalen samen het silhouet. Het model volgt het huidige gebouw, zoals zichtbaar op de foto’s van Het Park en Rodi uit 2026.

## Afbakening en plaatsing

- Het enige te vervangen pand is `NL.IMBAG.Pand.0405100000551444`. De actuele BAG vermeldt bouwjaar 2003 en drie actieve verblijfsobjecten met bijeenkomstfunctie aan Westerdijk 2, 4 en 6. Het pand heeft een geprojecteerde contour van 4.516,62 m². De lage westelijke strook volgt het laaddok en de plint uit BAG en PDOK.
- Het nulpunt is RD `132220, 517194`. De lokale x-as maakt −13,51° met RD-oost en volgt de rechte gevel aan de Westerdijk. De 44 steekproefpunten liggen op droge bestrating, dijk en wandelstrook. De AHN5-meting loopt van ongeveer 0,65 m NAP aan de lage kade tot 3,21 m NAP aan de landzijde, met een mediaan van 1,14 m NAP. Het ontwerp gebruikt 1,13 m NAP en een vlakke printvoet van 1,125 m onder dit nulpunt. De Westerdijk en het water komen uit hun eigen kaartlagen.

## Bouwvorm en controle

De gemeten dakvlakken van 3DBAG en AHN5 zijn gebruikt voor de geknikte koperkappen en voor de schuine overgang tussen de Hamletzaal en de watervleugel. De vlakke toneeltoren ligt ongeveer op 30,26 m NAP. De vereenvoudigde dakopbouw komt tot 30,74 m NAP. Het hoogste AHN5-meetpunt van 32,064 m NAP staat los van het hoofdprofiel. De reguliere toren- en zaalvlakken zijn ook in AHN4 zichtbaar.

De plaats en breedte van enkele vensternissen en inhammen, de overgangen tussen kleine dakvlakken en het lage dienstvolume aan het laaddok zijn benaderd. Dunne uitstekende luifels zijn opgenomen in de massa van de gevel. Losse installaties, raamroeden en belettering zijn op de afdrukschaal weggelaten.

Vier schuine renderaanzichten zijn vergeleken met de echte PDOK 3D Basisvoorziening en schuine bronfoto’s van de stadszijde en de waterkant. De binaire STL meet 126,00 × 47,55 × 30,74 mm op 1:1000. De uitvoer bestaat uit één gesloten schil. De exacte Float32-controle gaf 1.434 driehoeken, 2.151 randen met elk twee aangrenzende driehoeken, Eulergetal 2, nul collineaire driehoeken en nul vlakken met meer dan 45° overhang ten opzichte van de printverticaal boven de voet.

- [Kaartcontrole](http://localhost:3000/kaart/52.64173/5.05069/200/1x1/0)
- [Het Park en het huidige theater](https://hetpark.nl/over-ons/over-het-park/)
- [Zalen en technische tekeningen](https://hetpark.nl/over-ons/techniek-artiesten/)
- [Ontwerp door Alberts & Van Huut](https://architectenweb.nl/projecten/project.aspx?id=2562)
- [Actueel BAG-pand met Westerdijk 2, 4 en 6](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/3cfde20d-4a85-51d9-b500-60243091e4aa)
- [3DBAG-dakmeting](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0405100000551444) en [AHN](https://www.ahn.nl/ahn-viewer)
- [Waterzijde op de website van Het Park](https://hetpark.nl/) en [toneeltoren aan de landzijde in 2026](https://www.rodi.nl/hoorn/gemeentenieuws/486183/kom-naar-het-grote-lijsttrekkersdebat-in-schouwburg-het-park-in-hoorn)

Herbouwen met `node scripts/generate-schouwburg-het-park.mjs`.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 160 × 160 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
