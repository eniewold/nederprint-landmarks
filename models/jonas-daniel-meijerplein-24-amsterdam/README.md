# Joods Museum, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012182037` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122078.62, 486692.67). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.21 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De afzonderlijke synagogekappen zijn behouden. Op de Nieuwe Synagoge staat een achtkantige lantaarn met klokvormige bekroning. Hoge boogvensters markeren de gebedszalen. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 12 gevelvlakken uitgewerkt. Het eerste vlak is 43.11 m breed en heeft 1 lagen met 12 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-jonas-daniel-meijerplein-24-amsterdam.mjs` genereert de GLB, het catalogusbestand en `jonas-daniel-meijerplein-24-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 51.1 × 51.7 × 24.8 mm. De STL telt 5206 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [jonas-daniel-meijerplein-24-amsterdam.json](jonas-daniel-meijerplein-24-amsterdam.json).
