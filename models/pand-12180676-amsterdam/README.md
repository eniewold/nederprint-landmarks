# ARTIS · Bijgebouw bij de kassen, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180676` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123177.87, 486444.4). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +4.20 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 3.42 m breed en heeft 1 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12180676-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12180676-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 3 × 3.9 × 2.9 mm. De STL telt 220 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12180676-amsterdam.json](pand-12180676-amsterdam.json).
