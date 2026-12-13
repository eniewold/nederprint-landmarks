# Haarlemmer Houttuinen 61, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180348` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121161.89, 488316.82). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.78 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 5.82 m breed en heeft 4 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-haarlemmer-houttuinen-61-amsterdam.mjs` genereert de GLB, het catalogusbestand en `haarlemmer-houttuinen-61-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 20 × 21 × 14.5 mm. De STL telt 220 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [haarlemmer-houttuinen-61-amsterdam.json](haarlemmer-houttuinen-61-amsterdam.json).
