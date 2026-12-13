# Pand 12167583, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012167583` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121135.74, 488650.05). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.33 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 2.68 m breed en heeft 1 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12167583-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12167583-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 3 × 3.9 × 3.4 mm. De STL telt 54 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12167583-amsterdam.json](pand-12167583-amsterdam.json).
