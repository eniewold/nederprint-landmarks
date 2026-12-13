# Lange Leidsedwarsstraat 208, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012172908` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120898.74, 486181.43). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.05 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 4.19 m breed en heeft 3 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-lange-leidsedwarsstraat-208-amsterdam.mjs` genereert de GLB, het catalogusbestand en `lange-leidsedwarsstraat-208-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 15 × 14 × 11.9 mm. De STL telt 222 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [lange-leidsedwarsstraat-208-amsterdam.json](lange-leidsedwarsstraat-208-amsterdam.json).
