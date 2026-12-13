# Universiteitsbibliotheek, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012169331` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121488.8, 486838.13). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.77 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De drie vleugels omsluiten de glazen overkapping. De driehoekige facetten, de nok en de geveltop aan de gracht zijn afzonderlijk gevormd. Het atrium is voor printbaarheid massief tot aan de voet. De kaphoogte is geschat uit de omliggende dakranden. Het bovenste venster ligt in de tuitgevel. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 16 gevelvlakken uitgewerkt. Het eerste vlak is 53.01 m breed en heeft 3 lagen met 19 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. De bovengrondse dakcontour kan afwijken van de juridische pandgrens.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-vendelstraat-2-amsterdam.mjs` genereert de GLB, het catalogusbestand en `vendelstraat-2-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 71.2 × 68.6 × 24.2 mm. De STL telt 10912 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [vendelstraat-2-amsterdam.json](vendelstraat-2-amsterdam.json).
