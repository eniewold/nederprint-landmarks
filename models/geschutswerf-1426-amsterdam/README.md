# Geschutswerf 14–26, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012165818` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123303.26, 486617.15). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.91 m.

## Model

Het dak en de gevelvlakken volgen AHN. Beide langgerekte loodsen zijn afzonderlijk voorzien van een reeks brede nissen en een eigen indeling op de koppen. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 8 gevelvlakken uitgewerkt. Het eerste vlak is 31.0 m breed en heeft één laag met 8 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-geschutswerf-1426-amsterdam.mjs` genereert de GLB, het catalogusbestand en `geschutswerf-1426-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 109.5 × 72 × 7.4 mm. De STL telt 1280 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [geschutswerf-1426-amsterdam.json](geschutswerf-1426-amsterdam.json).
