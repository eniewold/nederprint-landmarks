# Prinsengracht 371, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012173608` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120722.23, 487214.85). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.64 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 13.45 m breed en heeft 1 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-prinsengracht-371-amsterdam.mjs` genereert de GLB, het catalogusbestand en `prinsengracht-371-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 21.5 × 20 × 17.3 mm. De STL telt 1392 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [prinsengracht-371-amsterdam.json](prinsengracht-371-amsterdam.json).
