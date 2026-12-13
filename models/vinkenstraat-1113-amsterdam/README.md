# Vinkenstraat 11–13, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100100093882` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121025.85, 488287.99). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.87 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 12.98 m breed en heeft 5 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-vinkenstraat-1113-amsterdam.mjs` genereert de GLB, het catalogusbestand en `vinkenstraat-1113-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 16.4 × 16 × 16.6 mm. De STL telt 852 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [vinkenstraat-1113-amsterdam.json](vinkenstraat-1113-amsterdam.json).
