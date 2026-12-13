# Pand 12173535, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012173535` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120322.52, 486765.71). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.70 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 26.75 m breed en heeft 1 lagen met 12 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12173535-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12173535-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 13.5 × 26.1 × 3.6 mm. De STL telt 828 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12173535-amsterdam.json](pand-12173535-amsterdam.json).
