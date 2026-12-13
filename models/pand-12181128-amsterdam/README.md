# ARTIS · Noordelijke portiersloge, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181128` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122686.23, 486704.71). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.37 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De twee afzonderlijke poortloges zijn als bij elkaar horende volumes behandeld, met een plint, doorgang, afdekking en kleine bekroning. Het open hekwerk tussen de loges is niet geprint. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 2.69 m breed en heeft 1 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12181128-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12181128-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 3.8 × 3.8 × 6.5 mm. De STL telt 324 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12181128-amsterdam.json](pand-12181128-amsterdam.json).
