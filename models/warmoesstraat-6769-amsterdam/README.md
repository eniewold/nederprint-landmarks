# Warmoesstraat 67–69, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012178280` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121690.4, 487571.87). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.02 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 12.36 m breed en heeft 4 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-warmoesstraat-6769-amsterdam.mjs` genereert de GLB, het catalogusbestand en `warmoesstraat-6769-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 39.2 × 27.3 × 15.8 mm. De STL telt 2186 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [warmoesstraat-6769-amsterdam.json](warmoesstraat-6769-amsterdam.json).
