# Ir. Jakoba Mulderplein 2–36, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170524` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123450.47, 486581.63). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.91 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De vensterindeling van de voormalige Oranje-Nassaukazerne loopt over de perceelgrenzen door. De gevels aan de Sarphatistraat en de Louise Wentstraat hebben drie lagen met hoge vensters. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 27.12 m breed en heeft 3 lagen met 9 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-ir-jakoba-mulderplein-236-amsterdam.mjs` genereert de GLB, het catalogusbestand en `ir-jakoba-mulderplein-236-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 34.7 × 34.8 × 20.1 mm. De STL telt 5430 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [ir-jakoba-mulderplein-236-amsterdam.json](ir-jakoba-mulderplein-236-amsterdam.json).
