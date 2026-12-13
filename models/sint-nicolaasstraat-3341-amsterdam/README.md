# Sint Nicolaasstraat 33–41, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168121` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121322.78, 487550.46). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.87 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 9.59 m breed en heeft 3 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-sint-nicolaasstraat-3341-amsterdam.mjs` genereert de GLB, het catalogusbestand en `sint-nicolaasstraat-3341-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 12 × 20.3 × 12.3 mm. De STL telt 570 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [sint-nicolaasstraat-3341-amsterdam.json](sint-nicolaasstraat-3341-amsterdam.json).
