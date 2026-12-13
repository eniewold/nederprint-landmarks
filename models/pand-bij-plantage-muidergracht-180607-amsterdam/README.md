# ARTIS · Werkplaatsen aan de zuidkade, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180607` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123121.39, 486379.04). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.68 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevel aan het water en de kant van het park zijn afzonderlijk beoordeeld. De lage daklijn en grotere poortopeningen zijn afgestemd op de plaatselijke hoogte en breedte. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 7 gevelvlakken uitgewerkt. Het eerste vlak is 29.19 m breed en heeft 1 lagen met 8 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-bij-plantage-muidergracht-180607-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-bij-plantage-muidergracht-180607-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 33.8 × 26.8 × 11.5 mm. De STL telt 1490 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-bij-plantage-muidergracht-180607-amsterdam.json](pand-bij-plantage-muidergracht-180607-amsterdam.json).
