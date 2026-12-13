# Eerste Weteringdwarsstraat 20, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012177116` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121031.05, 486113.3). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.78 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 5.16 m breed en heeft 3 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-eerste-weteringdwarsstraat-20-amsterdam.mjs` genereert de GLB, het catalogusbestand en `eerste-weteringdwarsstraat-20-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 7.3 × 11.4 × 12.8 mm. De STL telt 326 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [eerste-weteringdwarsstraat-20-amsterdam.json](eerste-weteringdwarsstraat-20-amsterdam.json).
