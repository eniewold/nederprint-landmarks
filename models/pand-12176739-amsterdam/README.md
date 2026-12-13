# Pand 12176739, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012176739` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120855.19, 487122.68). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.14 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 6.02 m breed en heeft 4 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12176739-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12176739-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 2.2 × 6.1 × 15.9 mm. De STL telt 140 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12176739-amsterdam.json](pand-12176739-amsterdam.json).
