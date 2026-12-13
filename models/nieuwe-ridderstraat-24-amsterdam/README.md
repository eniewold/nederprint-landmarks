# Nieuwe Ridderstraat 24, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012241718` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122003.97, 487339.13). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.54 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 8.46 m breed en heeft 1 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwe-ridderstraat-24-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwe-ridderstraat-24-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 11 × 12.6 × 12.6 mm. De STL telt 206 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwe-ridderstraat-24-amsterdam.json](nieuwe-ridderstraat-24-amsterdam.json).
