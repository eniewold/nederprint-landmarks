# ARTIS · Oostelijke galerij aan het zuidpad, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181749` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122984.97, 486467.73). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.56 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 31.28 m breed en heeft 1 lagen met 7 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12181749-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12181749-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 26.3 × 34 × 4.2 mm. De STL telt 1256 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12181749-amsterdam.json](pand-12181749-amsterdam.json).
