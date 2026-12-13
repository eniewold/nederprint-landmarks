# Lepelstraat 10–56, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181828` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122219.41, 486192.47). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.00 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 42.68 m breed en heeft 4 lagen met 19 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-lepelstraat-1056-amsterdam.mjs` genereert de GLB, het catalogusbestand en `lepelstraat-1056-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 43.7 × 23.9 × 16.4 mm. De STL telt 3236 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [lepelstraat-1056-amsterdam.json](lepelstraat-1056-amsterdam.json).
