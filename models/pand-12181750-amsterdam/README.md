# ARTIS · Historisch verblijf uit 1916, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181750` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122985.48, 486540.59). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.53 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 5.66 m breed en heeft 1 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12181750-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12181750-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 11.6 × 9.8 × 7 mm. De STL telt 442 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12181750-amsterdam.json](pand-12181750-amsterdam.json).
