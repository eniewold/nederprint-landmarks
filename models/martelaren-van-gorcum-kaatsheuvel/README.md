# Martelaren van Gorcum (Kaatsheuvel)

P. Stornebrink ontwierp de neoromaanse kerk aan de Erasstraat 8 in Berndijk. Ze werd in 1894–1895 gebouwd en op 23 april 1895 ingezegend. Het is rijksmonument 524400. De parochie onttrok het gebouw op 8 juli 2024 aan de eredienst. In juli 2026 verleende de gemeente een vergunning voor herbestemming van de inventaris.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kerk`.
- De catalogus plaatst het model op RD (129275, 407594). De lokale X-as loopt van het westfront naar het oostkoor, 1,43° tegen de klok in vanaf RD-oost.
- De binaire STL meet 42,80 × 20,13 × 29,35 mm op schaal 1:1000.

De kerk en het deel van de lage verbinding dat binnen de contour ligt vervangen BAG-pand `0809100000003835`. De pastorie en kerkhofkapel staan in afzonderlijke BAG-contouren. Zeven grondmonsters liggen langs en vóór de kerk. De vlakke voet ligt 0,55 m onder het lokale nulpunt.

Genereer de bestanden met `node scripts/generate-martelaren-van-gorcum-kaatsheuvel.mjs`.

## Bouwvorm en maten

Twee westtorens hebben een vierkante onderbouw, achtkantige galmverdieping en slanke leien spits. Daartussen liggen een rondboogportaal en het venster van de orgeltribune. Het korte driebeukige schip sluit aan op de achtzijdige koepelruimte, de oostelijke koortravee en het lager rechtgesloten koor. De twee dwarsgevels hebben kleine hoektorentjes, rondboogvensters en rozetten. Vier halfronde absiden staan naast de dwarsgevels. De verdwenen glazen koepel is op de huidige afdekking vlak.

BAG en PDOK-luchtfoto bepalen de voetafdruk. AHN en de LoD2.2-vlakken geven de kerknok rond NAP +20,53 m, de vlakke centrale afdekking rond +20,81 m en het maaiveld rond +4,30 m. De hoogste samenhangende AHN-metingen van de spitsen liggen rond +32 à +33 m. De gelijke spitsen eindigen op basis van foto's op NAP +33,10 m. De hoogten van de overgangen, vormen van de kleine torentjes, dieptes van de vensters en galmgaten en kleine aansluitingen van de verbinding zijn geschat. Slanke kruisen, heiligenbeelden, galmborden en glasroeden zijn weggelaten.

## Geometriecontrole

De generator meldt `NoError`, één gesloten volume, genus 0 en 3448 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

## Bronnen

- [Rijksmonumentenregister 524400](https://monumentenregister.cultureelerfgoed.nl/monumenten/524400) en [Parochie H. Willibrord](https://parochiewillibrord.nl/hh-martelaren-van-gorcum/) voor geschiedenis, datering, bouwdelen en sluiting.
- [Gemeentelijke vergunning voor de inventaris](https://zoek.officielebekendmakingen.nl/gmb-2026-337488.html) voor de situatie in 2026.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0809100000003835), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contouren en hoogtes.
- [Westgevel, Rijksdienst voor het Cultureel Erfgoed](https://commons.wikimedia.org/wiki/File:Overzicht_westgevel_met_dubbeltorenfront_-_Kaatsheuvel_-_20346868_-_RCE.jpg) en [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:H.H._Martelaren_van_Gorkumkerk_(Kaatsheuvel)) voor het huidige exterieur.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.65658/5.01544/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 3448 driehoeken zonder steungroepen. Op de kaart blijft de aangrenzende pastorie zichtbaar als afzonderlijk pand.
