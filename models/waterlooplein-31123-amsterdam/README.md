# Waterlooplein 31–123, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012165554` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121941.18, 486888.5). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.69 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 7 gevelvlakken uitgewerkt. Het eerste vlak is 12.45 m breed en heeft 8 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-waterlooplein-31123-amsterdam.mjs` genereert de GLB, het catalogusbestand en `waterlooplein-31123-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 47.8 × 46.8 × 28.5 mm. De STL telt 3650 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [waterlooplein-31123-amsterdam.json](waterlooplein-31123-amsterdam.json).
