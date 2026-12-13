# ARTIS · Klein bouwwerk bij de zuidpoort, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180603` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123130.0, 486378.14). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.59 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. Hoge uitschieters van boomkronen zijn afgevlakt. De dakhoogte onder het gebladerte is een schatting. Bij dit kleine of ingesloten bouwdeel zijn de gevels gesloten gehouden. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12180603-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12180603-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 1.8 × 1.5 × 5 mm. De STL telt 16 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12180603-amsterdam.json](pand-12180603-amsterdam.json).
