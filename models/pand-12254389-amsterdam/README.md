# Pand 12254389, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012254389` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122465.41, 486977.33). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.00 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Bij dit kleine of ingesloten bouwdeel zijn de gevels gesloten gehouden. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12254389-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12254389-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 1.6 × 2.5 × 2.9 mm. De STL telt 12 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12254389-amsterdam.json](pand-12254389-amsterdam.json).
