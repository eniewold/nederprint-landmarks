# Tweede Weteringdwarsstraat 69, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175971` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121171.38, 486058.57). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.92 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 4.11 m breed en heeft 4 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-tweede-weteringdwarsstraat-69-amsterdam.mjs` genereert de GLB, het catalogusbestand en `tweede-weteringdwarsstraat-69-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 7 × 14.2 × 13.9 mm. De STL telt 164 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [tweede-weteringdwarsstraat-69-amsterdam.json](tweede-weteringdwarsstraat-69-amsterdam.json).
