# Pand 12181122, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181122` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122382.63, 486886.56). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.04 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Bij dit kleine of ingesloten bouwdeel zijn de gevels gesloten gehouden. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12181122-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12181122-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 6.5 × 5.5 × 2.9 mm. De STL telt 12 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12181122-amsterdam.json](pand-12181122-amsterdam.json).
