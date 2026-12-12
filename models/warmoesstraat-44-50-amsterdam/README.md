# Warmoesstraat 44–50, Amsterdam

Vier achtergevels aan het Damrak delen één BAG-pand. Van links naar rechts staan een donkere tuitgevel, een rood pakhuis met hoge boogopeningen, een verhoogde lijstgevel en een lager huis met een driehoekige top. De vier straatgevels en twee binnenplaatsen zijn afzonderlijk gemodelleerd.

## Ligging en maatvoering

Het model vervangt uitsluitend `NL.IMBAG.Pand.0363100012165091`. Het lokale nulpunt ligt op RD 121692.399, 487652.529 (EPSG:28992). De X-as volgt de gevel langs het Damrak, de Y-as wijst vanaf de waterkant het pand in. De laagste van 3 PDOK-metingen op het water ligt op 42.941 m ellipsoïdaal. De onderkant zakt 0,50 m in de kaart.

De glasvlakken, terugliggende deuren en vensterassen zijn als reliëf in de bouwmassa verwerkt. De afstanden en profileringen zijn schattingen voor schaal 1:1000. Kleine ornamenten, tekst en kozijnroeden zijn weggelaten. De straatgevels en zijramen zijn schematisch weergegeven.

## Genereren en controleren

Voer `node scripts/generate-warmoesstraat-44-50-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt `scripts/damrak-c-waterfront.mjs` en de lokale dak- en wandcoördinaten in het eigen script. Het GLB gebruikt meters en de STL millimeters op 1:1000. De STL meet 27.9 × 30.5 × 21.6 mm en bevat 8842 driehoeken. Het model heeft één gesloten volume met genus 2 en status `NoError`.

## Bronnen

- [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165091) © [3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De bronvlakken zijn omgezet naar lokale assen, getrianguleerd en aangepast voor de printbasis, gevels en dakdetails.
- [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de perceelsgrenzen en controle van de bouwmassa.
- [Beeldreferentie 1](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=51) voor de gevel aan de waterkant van het Damrak.
- [Beeldreferentie 2](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=384) voor de gevel aan de waterkant van het Damrak.
- [Beeldreferentie 3](https://nomadsfix.com/5-days-in-amsterdam-for-the-first-timers/) voor de gevel aan de waterkant van het Damrak.
