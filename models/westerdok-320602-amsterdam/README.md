# Westerdok 320–602, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012186086` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121307.73, 488678.88). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.37 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 15 gevelvlakken uitgewerkt. Het eerste vlak is 8.25 m breed en heeft 7 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-westerdok-320602-amsterdam.mjs` genereert de GLB, het catalogusbestand en `westerdok-320602-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 97.8 × 120 × 37.7 mm. De STL telt 15702 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [westerdok-320602-amsterdam.json](westerdok-320602-amsterdam.json).
