# Warmoesstraat 14, Amsterdam

De bakstenen achtergevel aan het Damrak heeft drie vensterassen onder een doorlopende kroonlijst. De dakkapel ligt links van het midden van het rode gevelvlak.

## Ligging en maatvoering

Het model vervangt uitsluitend `NL.IMBAG.Pand.0363100012165095`. Het lokale nulpunt ligt op RD 121746.369, 487714.879 (EPSG:28992). De X-as volgt de gevel langs het Damrak, de Y-as wijst vanaf de waterkant het pand in. De laagste van 3 PDOK-metingen op het water ligt op 42.940 m ellipsoïdaal. De onderkant zakt 0,50 m in de kaart.

De glasvlakken, terugliggende deuren en vensterassen zijn als reliëf in de bouwmassa verwerkt. De afstanden en profileringen zijn schattingen voor schaal 1:1000. Kleine ornamenten, tekst en kozijnroeden zijn weggelaten. De straatgevels en zijramen zijn schematisch weergegeven.

## Genereren en controleren

Voer `node scripts/generate-warmoesstraat-14-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt `scripts/damrak-c-waterfront.mjs` en de lokale dak- en wandcoördinaten in het eigen script. Het GLB gebruikt meters en de STL millimeters op 1:1000. De STL meet 8.1 × 30.8 × 21.9 mm en bevat 2232 driehoeken. Het model heeft één gesloten volume met genus 0 en status `NoError`.

## Bronnen

- [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165095) © [3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De bronvlakken zijn omgezet naar lokale assen, getrianguleerd en aangepast voor de printbasis, gevels en dakdetails.
- [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de perceelsgrenzen en controle van de bouwmassa.
- [Beeldreferentie 1](https://www.flyingpig.nl/travel-blog/30-most-instagrammable-places-in-amsterdam-you-cant-miss/) voor de gevel aan de waterkant van het Damrak.
- [Beeldreferentie 2](https://unsplash.com/photos/multicolored-buildings-near-body-of-water-oKc7vCb4SS4) voor de gevel aan de waterkant van het Damrak.
