# Entrepotdok 164–202, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180529` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123316.11, 486580.54). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.54 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De hoogste bouwlaag steekt boven de pakhuizen uit. De vensterreeksen van de trapsgewijs terugliggende verdiepingen liggen telkens in het bijbehorende muurvlak. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 18 gevelvlakken uitgewerkt. Het eerste vlak is 4.41 m breed en heeft 4 lagen met één raamas. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-entrepotdok-164202-amsterdam.mjs` genereert de GLB, het catalogusbestand en `entrepotdok-164202-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 37.7 × 34.6 × 33.6 mm. De STL telt 4208 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [entrepotdok-164202-amsterdam.json](entrepotdok-164202-amsterdam.json).
