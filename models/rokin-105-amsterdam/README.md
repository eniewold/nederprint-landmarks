# Rokin 105, Amsterdam

Lage winkelpui met twee rijen van drie vensters en een smalle halsgevel. De nok loopt diep door tot aan de verspringende bebouwing rond de binnenplaats.

## Ligging en maatvoering

Het model vervangt uitsluitend `NL.IMBAG.Pand.0363100012168375`. Het lokale nulpunt ligt op RD 121326.873, 486990.551 (EPSG:28992). De X-as volgt het Rokin in zuidelijke richting en de Y-as wijst het pand in. De laagste van 3 PDOK-straatmetingen ligt op 43.341 m ellipsoïdaal. De onderkant zakt 0,50 m in de kaart.

De glasvlakken, terugliggende deuren en vensterassen zijn als reliëf in de bouwmassa verwerkt. De afstanden en profileringen zijn schattingen voor schaal 1:1000. Kleine ornamenten, tekst en kozijnroeden zijn weggelaten. Achtergevels en zijramen zijn schematisch weergegeven.

## Genereren en controleren

Voer `node scripts/generate-rokin-105-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt `scripts/rokin-c-gevels.mjs` en de lokale dak- en wandcoördinaten in het eigen script. Het GLB gebruikt meters en de STL millimeters op 1:1000. De STL meet 11.6 × 28.5 × 13.1 mm en bevat 1084 driehoeken. Het model heeft één gesloten volume met genus 0 en status `NoError`.

## Bronnen

- [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012168375) © [3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De bronvlakken zijn omgezet naar lokale assen, getrianguleerd en aangepast voor de printbasis, gevels en dakdetails.
- [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de perceelsgrenzen en controle van de bouwmassa.
- [The East Side of Rokin](https://mforamsterdam.com/the-east-side-of-rokin/) en [Amsterdam op de kaart](https://amsterdamopdekaart.nl/1850-1940/Rokin) als beeldreferenties voor de straatwand.
