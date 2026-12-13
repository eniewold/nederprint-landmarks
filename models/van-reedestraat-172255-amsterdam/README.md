# Van Reedestraat 172–255, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100100091391` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123915.25, 487249.66). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.72 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 28.65 m breed en heeft 17 lagen met 10 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-van-reedestraat-172255-amsterdam.mjs` genereert de GLB, het catalogusbestand en `van-reedestraat-172255-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 70.8 × 70.7 × 72.7 mm. De STL telt 9038 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [van-reedestraat-172255-amsterdam.json](van-reedestraat-172255-amsterdam.json).
