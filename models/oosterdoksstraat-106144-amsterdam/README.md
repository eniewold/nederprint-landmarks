# Oosterdoksstraat 106–144, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012164964` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122382.53, 487695.7). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +3.13 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 8 gevelvlakken uitgewerkt. Het eerste vlak is 28.9 m breed en heeft 14 lagen met 10 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-oosterdoksstraat-106144-amsterdam.mjs` genereert de GLB, het catalogusbestand en `oosterdoksstraat-106144-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 64.7 × 90.6 × 45.8 mm. De STL telt 13100 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [oosterdoksstraat-106144-amsterdam.json](oosterdoksstraat-106144-amsterdam.json).
