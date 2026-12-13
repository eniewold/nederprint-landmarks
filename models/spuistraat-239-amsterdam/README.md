# Spuistraat 239, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012165115` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121118.64, 487140.69). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.55 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De winkelvleugel aan de Spuistraat heeft drie brede boogvelden met een eigen pui. De afzonderlijke vleugel naar de Nieuwezijds Voorburgwal en de achterbouw volgen hun eigen dakvoet. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 15 gevelvlakken uitgewerkt. Het eerste vlak is 26.21 m breed en heeft 5 lagen met 8 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-spuistraat-239-amsterdam.mjs` genereert de GLB, het catalogusbestand en `spuistraat-239-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 56 × 50 × 20.5 mm. De STL telt 8948 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [spuistraat-239-amsterdam.json](spuistraat-239-amsterdam.json).
