# Pand 12182353, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012182353` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121996.14, 486704.51). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.05 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Bij dit kleine of ingesloten bouwdeel zijn de gevels gesloten gehouden. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12182353-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12182353-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 3.5 × 3.5 × 20.9 mm. De STL telt 148 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12182353-amsterdam.json](pand-12182353-amsterdam.json).
