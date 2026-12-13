# Haarlemmerstraat 116–120, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012167540` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121185.09, 488240.48). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.50 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 9.57 m breed en heeft 5 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-haarlemmerstraat-116120-amsterdam.mjs` genereert de GLB, het catalogusbestand en `haarlemmerstraat-116120-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 28.3 × 25.5 × 21.4 mm. De STL telt 830 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [haarlemmerstraat-116120-amsterdam.json](haarlemmerstraat-116120-amsterdam.json).
