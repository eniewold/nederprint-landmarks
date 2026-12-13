# Pand 100093731, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100100093731` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122940.48, 487371.64). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.52 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 3.32 m breed en heeft 1 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-100093731-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-100093731-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 4.7 × 4.7 × 4 mm. De STL telt 76 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-100093731-amsterdam.json](pand-100093731-amsterdam.json).
