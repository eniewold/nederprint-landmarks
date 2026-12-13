# Derde Weteringdwarsstraat 3–5, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175079` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121068.56, 486041.58). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.87 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 8.23 m breed en heeft 3 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-derde-weteringdwarsstraat-35-amsterdam.mjs` genereert de GLB, het catalogusbestand en `derde-weteringdwarsstraat-35-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 9.8 × 12.4 × 14.9 mm. De STL telt 616 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [derde-weteringdwarsstraat-35-amsterdam.json](derde-weteringdwarsstraat-35-amsterdam.json).
