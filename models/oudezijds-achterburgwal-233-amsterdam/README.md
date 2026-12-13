# BG5 aan de Vendelstraat, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180196` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121513.46, 486912.03). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.55 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Beide kliniekvleugels, de koppen bij de Vendelstraat en de middenpartijen hebben eigen vensters. De taps toelopende zuiduitbouw en de lichtstraten op de twee tussendaken volgen de luchtfoto. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 31 gevelvlakken uitgewerkt. Het eerste vlak is 23.41 m breed en heeft 3 lagen met 7 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-oudezijds-achterburgwal-233-amsterdam.mjs` genereert de GLB, het catalogusbestand en `oudezijds-achterburgwal-233-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 59.4 × 72 × 22.6 mm. De STL telt 13868 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [oudezijds-achterburgwal-233-amsterdam.json](oudezijds-achterburgwal-233-amsterdam.json).
