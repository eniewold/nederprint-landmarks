# Johanna ter Meulenplein 4–48, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181496` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123398.07, 486419.93). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.60 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De lange buitenwanden en kortere kopgevels hebben eigen raamreeksen. De opbouw volgt de gemeten hoogte per geveldeel. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 11 gevelvlakken uitgewerkt. Het eerste vlak is 16.77 m breed en heeft 7 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-johanna-ter-meulenplein-448-amsterdam.mjs` genereert de GLB, het catalogusbestand en `johanna-ter-meulenplein-448-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 23.6 × 23.6 × 25 mm. De STL telt 4530 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [johanna-ter-meulenplein-448-amsterdam.json](johanna-ter-meulenplein-448-amsterdam.json).
