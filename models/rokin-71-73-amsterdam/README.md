# Rokin 71–73, Amsterdam

Twee afzonderlijke straatgevels binnen één pand. De halsgevel links en de hogere lijstgevel rechts hebben elk drie vensterassen. De stoep voor de ingang is teruggebracht tot een lage trede.

## Ligging en maatvoering

Het model vervangt uitsluitend `NL.IMBAG.Pand.0363100012168528`. Het lokale nulpunt ligt op RD 121345.069, 487099.093 (EPSG:28992). De X-as volgt het Rokin in zuidelijke richting en de Y-as wijst het pand in. De laagste van 3 PDOK-straatmetingen ligt op 43.435 m ellipsoïdaal. De onderkant zakt 0,50 m in de kaart.

De glasvlakken, terugliggende deuren en vensterassen zijn als reliëf in de bouwmassa verwerkt. De afstanden en profileringen zijn schattingen voor schaal 1:1000. Kleine ornamenten, tekst en kozijnroeden zijn weggelaten. Achtergevels en zijramen zijn schematisch weergegeven.

## Genereren en controleren

Voer `node scripts/generate-rokin-71-73-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt `scripts/rokin-c-gevels.mjs` en de lokale dak- en wandcoördinaten in het eigen script. Het GLB gebruikt meters en de STL millimeters op 1:1000. De STL meet 13.8 × 29.2 × 21.2 mm en bevat 2006 driehoeken. Het model heeft één gesloten volume met genus 0 en status `NoError`.

## Bronnen

- [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012168528) © [3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De bronvlakken zijn omgezet naar lokale assen, getrianguleerd en aangepast voor de printbasis, gevels en dakdetails.
- [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de perceelsgrenzen en controle van de bouwmassa.
- [The East Side of Rokin](https://mforamsterdam.com/the-east-side-of-rokin/) en [Amsterdam op de kaart](https://amsterdamopdekaart.nl/1850-1940/Rokin) als beeldreferenties voor de straatwand.
