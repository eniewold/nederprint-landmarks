# ARTIS · Zuidelijke dienstloge, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180526` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123263.37, 486523.17). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.01 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevel aan het water en de kant van het park zijn afzonderlijk beoordeeld. De lage daklijn en grotere poortopeningen zijn afgestemd op de plaatselijke hoogte en breedte. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 6.64 m breed en heeft 1 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-bij-plantage-muidergracht-180526-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-bij-plantage-muidergracht-180526-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 7.9 × 6.9 × 3.4 mm. De STL telt 220 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-bij-plantage-muidergracht-180526-amsterdam.json](pand-bij-plantage-muidergracht-180526-amsterdam.json).
