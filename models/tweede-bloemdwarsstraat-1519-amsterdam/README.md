# Tweede Bloemdwarsstraat 15–19, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012167942` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120447.5, 487425.69). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.44 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 27.46 m breed en heeft 4 lagen met 9 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-tweede-bloemdwarsstraat-1519-amsterdam.mjs` genereert de GLB, het catalogusbestand en `tweede-bloemdwarsstraat-1519-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 20 × 27.7 × 12.1 mm. De STL telt 840 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [tweede-bloemdwarsstraat-1519-amsterdam.json](tweede-bloemdwarsstraat-1519-amsterdam.json).
