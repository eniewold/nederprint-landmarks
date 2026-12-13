# ARTIS · Hoekgebouw aan de zuidpoort, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180605` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123112.89, 486365.65). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.71 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. Hoge uitschieters van boomkronen zijn afgevlakt. De dakhoogte onder het gebladerte is een schatting. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 6.02 m breed en heeft 1 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12180605-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12180605-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 7.2 × 6.6 × 5 mm. De STL telt 164 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12180605-amsterdam.json](pand-12180605-amsterdam.json).
