# Haarlemmer Houttuinen 159–163, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180349` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121174.39, 488292.24). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.70 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 12.8 m breed en heeft 4 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-haarlemmer-houttuinen-159163-amsterdam.mjs` genereert de GLB, het catalogusbestand en `haarlemmer-houttuinen-159163-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 13.1 × 12.8 × 15.1 mm. De STL telt 1016 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [haarlemmer-houttuinen-159163-amsterdam.json](haarlemmer-houttuinen-159163-amsterdam.json).
