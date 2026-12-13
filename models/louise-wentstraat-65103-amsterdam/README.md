# Louise Wentstraat 65–103, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170399` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123334.38, 486474.08). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.43 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De vensterindeling van de voormalige Oranje-Nassaukazerne loopt over de perceelgrenzen door. De gevels aan de Sarphatistraat en de Louise Wentstraat hebben drie lagen met hoge vensters. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 35.84 m breed en heeft 3 lagen met 12 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-louise-wentstraat-65103-amsterdam.mjs` genereert de GLB, het catalogusbestand en `louise-wentstraat-65103-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 39.7 × 39.5 × 19.4 mm. De STL telt 3662 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [louise-wentstraat-65103-amsterdam.json](louise-wentstraat-65103-amsterdam.json).
