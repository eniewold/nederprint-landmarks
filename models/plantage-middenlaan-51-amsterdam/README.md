# ARTIS · Directeurswoning, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181158` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122910.64, 486466.45). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.64 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De straatzijde aan de Plantage Middenlaan is uitgewerkt met eigen deur- en vensterassen, een geprofileerde lijst en een afzonderlijk gemodelleerde kap of dakrand. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 5 gevelvlakken uitgewerkt. Het eerste vlak is 12.31 m breed en heeft 3 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-plantage-middenlaan-51-amsterdam.mjs` genereert de GLB, het catalogusbestand en `plantage-middenlaan-51-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 16.5 × 18.8 × 13.9 mm. De STL telt 1224 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [plantage-middenlaan-51-amsterdam.json](plantage-middenlaan-51-amsterdam.json).
