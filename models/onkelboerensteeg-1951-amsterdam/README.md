# Onkelboerensteeg 19–51, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012182579` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121785.66, 487086.89). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.70 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 10.27 m breed en heeft 3 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-onkelboerensteeg-1951-amsterdam.mjs` genereert de GLB, het catalogusbestand en `onkelboerensteeg-1951-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 26.5 × 25.2 × 16.7 mm. De STL telt 1168 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [onkelboerensteeg-1951-amsterdam.json](onkelboerensteeg-1951-amsterdam.json).
