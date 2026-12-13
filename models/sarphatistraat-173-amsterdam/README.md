# Sarphatistraat 173, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170733` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122759.32, 486186.02). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.51 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 6.46 m breed en heeft 5 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-sarphatistraat-173-amsterdam.mjs` genereert de GLB, het catalogusbestand en `sarphatistraat-173-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 10.4 × 18.5 × 17.7 mm. De STL telt 732 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

3DBAG, TU Delft en 3DGI, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. LoD 2.2-dakvlakken op huidige BAG-contour geknipt. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [sarphatistraat-173-amsterdam.json](sarphatistraat-173-amsterdam.json).
