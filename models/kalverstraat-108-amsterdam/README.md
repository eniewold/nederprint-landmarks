# Kalverstraat 108, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175634` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121216.9, 487029.48). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.88 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De pui en de hogere verdiepingen hebben een eigen maatvoering. Het bovenste venster ligt in de halsgevel. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 6 gevelvlakken uitgewerkt. Het eerste vlak is 7.28 m breed en heeft 4 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als halsgevel. De bovengrondse dakcontour kan afwijken van de juridische pandgrens.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-kalverstraat-108-amsterdam.mjs` genereert de GLB, het catalogusbestand en `kalverstraat-108-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 30.3 × 12.3 × 21.2 mm. De STL telt 2654 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

3DBAG, TU Delft en 3DGI, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. LoD 2.2-dakvlakken op huidige BAG-contour geknipt. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [kalverstraat-108-amsterdam.json](kalverstraat-108-amsterdam.json).
