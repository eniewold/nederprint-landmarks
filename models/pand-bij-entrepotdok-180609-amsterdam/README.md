# ARTIS · Lange hal aan het Entrepotdok, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180609` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123106.22, 486628.99). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.79 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevel aan het water en de kant van het park zijn afzonderlijk beoordeeld. De lage daklijn en grotere poortopeningen zijn afgestemd op de plaatselijke hoogte en breedte. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 9 gevelvlakken uitgewerkt. Het eerste vlak is 46.02 m breed en heeft 1 lagen met 11 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-bij-entrepotdok-180609-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-bij-entrepotdok-180609-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 56.7 × 34.5 × 15.1 mm. De STL telt 2522 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-bij-entrepotdok-180609-amsterdam.json](pand-bij-entrepotdok-180609-amsterdam.json).
