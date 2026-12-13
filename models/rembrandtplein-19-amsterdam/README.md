# Rembrandtplein 19, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012171126` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121613.44, 486632.14). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.03 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De lage pleinplint, terugliggende bovenbouw, horizontale reeksen brede vensters en dakopbouw zijn apart gedimensioneerd. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 7 gevelvlakken uitgewerkt. Het eerste vlak is 8.22 m breed en heeft 1 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-rembrandtplein-19-amsterdam.mjs` genereert de GLB, het catalogusbestand en `rembrandtplein-19-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 20.8 × 38.6 × 27.4 mm. De STL telt 2476 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [rembrandtplein-19-amsterdam.json](rembrandtplein-19-amsterdam.json).
