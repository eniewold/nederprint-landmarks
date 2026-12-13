# Mr. Visserplein 7, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012182043` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122113.94, 486793.86). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.12 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 36.04 m breed en heeft 1 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-mr-visserplein-7-amsterdam.mjs` genereert de GLB, het catalogusbestand en `mr-visserplein-7-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 38.9 × 43.7 × 2.7 mm. De STL telt 236 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [mr-visserplein-7-amsterdam.json](mr-visserplein-7-amsterdam.json).
