# Candida, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168537` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121257.68, 487605.98). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.48 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De smalle hoge traptoren en het dakaccent van Candida volgen het hoogste meetpunt. De horizontale vensterbanden zijn op alle vier de zijden gemodelleerd met inspringende glasstroken en borstweringen. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 18.02 m breed en heeft 9 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwezijds-voorburgwal-120-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwezijds-voorburgwal-120-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 27.7 × 25.7 × 41.8 mm. De STL telt 8120 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwezijds-voorburgwal-120-amsterdam.json](nieuwezijds-voorburgwal-120-amsterdam.json).
