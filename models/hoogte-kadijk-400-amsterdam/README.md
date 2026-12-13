# Hoogte Kadijk 400, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012251313` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123312.8, 486643.2). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.33 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De machinehal is geleed met getoogde ondervensters en bovenlichten. De noordkant heeft achttien vakken. De kopgevel heeft zeven assen en een verhoogde middenpartij. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 9 gevelvlakken uitgewerkt. Het eerste vlak is 32.91 m breed en heeft 4 lagen met 7 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-hoogte-kadijk-400-amsterdam.mjs` genereert de GLB, het catalogusbestand en `hoogte-kadijk-400-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 120.3 × 90.1 × 27.8 mm. De STL telt 8408 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [hoogte-kadijk-400-amsterdam.json](hoogte-kadijk-400-amsterdam.json).
