# Sarphatistraat 209, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181420` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122870.13, 486221.03). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.40 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 2.6 m breed en heeft 5 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-sarphatistraat-209-amsterdam.mjs` genereert de GLB, het catalogusbestand en `sarphatistraat-209-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 10.6 × 14.8 × 17.8 mm. De STL telt 396 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [sarphatistraat-209-amsterdam.json](sarphatistraat-209-amsterdam.json).
