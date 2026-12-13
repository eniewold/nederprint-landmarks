# Reguliersbreestraat 18–22, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168183` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121417.43, 486623.31). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.04 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 43.72 m breed en heeft 4 lagen met 15 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-reguliersbreestraat-1822-amsterdam.mjs` genereert de GLB, het catalogusbestand en `reguliersbreestraat-1822-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 48.9 × 65.9 × 21.6 mm. De STL telt 3650 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [reguliersbreestraat-1822-amsterdam.json](reguliersbreestraat-1822-amsterdam.json).
