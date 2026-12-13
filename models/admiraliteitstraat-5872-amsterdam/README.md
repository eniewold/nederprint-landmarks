# Admiraliteitstraat 58–72, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012169168` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123510.12, 486849.88). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.85 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 17.5 m breed en heeft 4 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-admiraliteitstraat-5872-amsterdam.mjs` genereert de GLB, het catalogusbestand en `admiraliteitstraat-5872-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 20.9 × 20.8 × 11.6 mm. De STL telt 812 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [admiraliteitstraat-5872-amsterdam.json](admiraliteitstraat-5872-amsterdam.json).
