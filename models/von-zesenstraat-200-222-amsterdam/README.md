# Von Zesenstraat 200–222, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012144130` in stadsdeel Oost. Het lokale nulpunt ligt op RD (123533.6, 486327.36). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.51 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 16.17 m breed en heeft 4 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-von-zesenstraat-200-222-amsterdam.mjs` genereert de GLB, het catalogusbestand en `von-zesenstraat-200-222-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 19 × 16.4 × 15.4 mm. De STL telt 1440 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [von-zesenstraat-200-222-amsterdam.json](von-zesenstraat-200-222-amsterdam.json).
