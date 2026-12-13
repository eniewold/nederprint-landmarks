# Oostenburgermiddenstraat 121, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012252823` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123675.02, 487212.18). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.78 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 6.02 m breed en heeft 5 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-oostenburgermiddenstraat-121-amsterdam.mjs` genereert de GLB, het catalogusbestand en `oostenburgermiddenstraat-121-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 19.7 × 19.6 × 22.6 mm. De STL telt 474 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [oostenburgermiddenstraat-121-amsterdam.json](oostenburgermiddenstraat-121-amsterdam.json).
