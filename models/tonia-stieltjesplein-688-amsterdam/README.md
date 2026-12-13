# Tonia Stieltjesplein 6–88, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100100091397` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123886.97, 487167.85). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.64 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 31.97 m breed en heeft 6 lagen met 11 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-tonia-stieltjesplein-688-amsterdam.mjs` genereert de GLB, het catalogusbestand en `tonia-stieltjesplein-688-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 41 × 41 × 19.7 mm. De STL telt 2782 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [tonia-stieltjesplein-688-amsterdam.json](tonia-stieltjesplein-688-amsterdam.json).
