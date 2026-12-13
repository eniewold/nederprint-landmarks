# Pand 12252741, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012252741` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122281.75, 486810.71). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.78 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 8.43 m breed en heeft 1 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12252741-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12252741-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 10 × 9.9 × 6.5 mm. De STL telt 198 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12252741-amsterdam.json](pand-12252741-amsterdam.json).
