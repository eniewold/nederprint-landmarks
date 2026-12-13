# Pand 12174138, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012174138` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120732.56, 487418.28). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.43 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 2.16 m breed en heeft 6 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12174138-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12174138-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 3 × 6.3 × 20.4 mm. De STL telt 124 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12174138-amsterdam.json](pand-12174138-amsterdam.json).
