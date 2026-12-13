# Sarphatistraat 43, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181999` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122217.45, 486006.28). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.65 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 6.69 m breed en heeft 4 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-sarphatistraat-43-amsterdam.mjs` genereert de GLB, het catalogusbestand en `sarphatistraat-43-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 10.9 × 16.1 × 17 mm. De STL telt 798 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [sarphatistraat-43-amsterdam.json](sarphatistraat-43-amsterdam.json).
