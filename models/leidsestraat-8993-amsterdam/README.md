# Leidsestraat 89–93, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012174475` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120729.76, 486425.3). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.64 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 12.82 m breed en heeft 5 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-leidsestraat-8993-amsterdam.mjs` genereert de GLB, het catalogusbestand en `leidsestraat-8993-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 22.5 × 26 × 18.2 mm. De STL telt 1184 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [leidsestraat-8993-amsterdam.json](leidsestraat-8993-amsterdam.json).
