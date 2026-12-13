# ARTIS, Groote Museum, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012165614` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122709.87, 486582.08). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.08 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De lange museumgevel heeft twee hoge bouwlagen met een smalle tussenstrook. De eindpartijen en de halfronde uitbouw aan de tuin zijn geleed, met een eigen kap op de uitbouw. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 7 gevelvlakken uitgewerkt. Het eerste vlak is 10.79 m breed en heeft 3 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-plantage-middenlaan-41-amsterdam.mjs` genereert de GLB, het catalogusbestand en `plantage-middenlaan-41-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 68 × 46 × 20.5 mm. De STL telt 6264 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [plantage-middenlaan-41-amsterdam.json](plantage-middenlaan-41-amsterdam.json).
