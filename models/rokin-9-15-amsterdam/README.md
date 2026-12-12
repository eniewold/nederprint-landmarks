# Rokin 9–15, Amsterdam

De dubbele topgevel, verticale pijlers en terugliggende ingang verbinden de brede winkelpanden. Twee reeksen vensters en een eigen travee rechts volgen de geknikte rooilijn.

## Ligging en maatvoering

Het model vervangt uitsluitend `NL.IMBAG.Pand.0363100012167909`. Het lokale nulpunt ligt op RD 121372.719, 487267.687 (EPSG:28992). De X-as volgt het Rokin in zuidelijke richting en de Y-as wijst het pand in. De laagste van 3 PDOK-straatmetingen ligt op 43.975 m ellipsoïdaal. De onderkant zakt 0,50 m in de kaart.

De glasvlakken, terugliggende deuren en vensterassen zijn als reliëf in de bouwmassa verwerkt. De afstanden en profileringen zijn schattingen voor schaal 1:1000. Kleine ornamenten, tekst en kozijnroeden zijn weggelaten. Achtergevels en zijramen zijn schematisch weergegeven.

## Genereren en controleren

Voer `node scripts/generate-rokin-9-15-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt `scripts/rokin-c-gevels.mjs` en de lokale dak- en wandcoördinaten in het eigen script. Het GLB gebruikt meters en de STL millimeters op 1:1000. De STL meet 24.2 × 27.1 × 25.2 mm en bevat 6480 driehoeken. Het model heeft één gesloten volume met genus 0 en status `NoError`.

## Bronnen

- [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012167909) © [3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De bronvlakken zijn omgezet naar lokale assen, getrianguleerd en aangepast voor de printbasis, gevels en dakdetails.
- [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de perceelsgrenzen en controle van de bouwmassa.
- [The East Side of Rokin](https://mforamsterdam.com/the-east-side-of-rokin/) en [Amsterdam op de kaart](https://amsterdamopdekaart.nl/1850-1940/Rokin) als beeldreferenties voor de straatwand.
