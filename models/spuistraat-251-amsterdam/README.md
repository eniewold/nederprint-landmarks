# Spuistraat 251, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175684` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121097.68, 487088.97). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.58 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De pui en de hogere verdiepingen hebben een eigen maatvoering. Smalle uitschieters van de dakreconstructie zijn begrensd aan de hand van de lokale hoogten. Het bovenste venster ligt in de tuitgevel. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er is één gevelvlak uitgewerkt. Het eerste vlak is 4.89 m breed en heeft 4 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-spuistraat-251-amsterdam.mjs` genereert de GLB, het catalogusbestand en `spuistraat-251-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 16 × 8.1 × 19.2 mm. De STL telt 690 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [spuistraat-251-amsterdam.json](spuistraat-251-amsterdam.json).
