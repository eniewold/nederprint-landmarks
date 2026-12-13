# ARTIS · Noordwestelijk bijgebouw bij De Volharding, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180610` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123086.23, 486570.32). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.32 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. Hoge uitschieters van boomkronen zijn afgevlakt. De dakhoogte onder het gebladerte is een schatting. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 9.33 m breed en heeft 1 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12180610-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12180610-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 11.3 × 10.1 × 5.5 mm. De STL telt 608 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12180610-amsterdam.json](pand-12180610-amsterdam.json).
