# Voormalige Stadstimmertuin 1, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170764` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122152.26, 486058.35). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.58 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 8 gevelvlakken uitgewerkt. Het eerste vlak is 40.42 m breed en heeft 3 lagen met 18 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-voormalige-stadstimmertuin-1-amsterdam.mjs` genereert de GLB, het catalogusbestand en `voormalige-stadstimmertuin-1-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 41.3 × 28.2 × 20.8 mm. De STL telt 2330 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [voormalige-stadstimmertuin-1-amsterdam.json](voormalige-stadstimmertuin-1-amsterdam.json).
