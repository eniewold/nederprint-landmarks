# BG3 · Binnengasthuisstraat 9, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180195` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121467.3, 486899.86). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.42 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De ronde bouw heeft twee vensterbanden langs de gebogen omtrek en een afgeronde dakopbouw. Het hogere voorhuis heeft een eigen entree en vier vensterlagen. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 26 gevelvlakken uitgewerkt. Het eerste vlak is 15.5 m breed en heeft 4 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-binnengasthuisstraat-9-amsterdam.mjs` genereert de GLB, het catalogusbestand en `binnengasthuisstraat-9-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 24.5 × 35.1 × 20.8 mm. De STL telt 4170 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [binnengasthuisstraat-9-amsterdam.json](binnengasthuisstraat-9-amsterdam.json).
