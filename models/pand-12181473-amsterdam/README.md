# ARTIS · Klein paviljoen aan het middenpad, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181473` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122804.42, 486610.9). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP -0.20 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. Hoge uitschieters van boomkronen zijn afgevlakt. De dakhoogte onder het gebladerte is een schatting. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 3.12 m breed en heeft 1 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12181473-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12181473-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 4 × 3.9 × 4.4 mm. De STL telt 220 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12181473-amsterdam.json](pand-12181473-amsterdam.json).
