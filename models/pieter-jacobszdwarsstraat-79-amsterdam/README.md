# Pieter Jacobszdwarsstraat 7–9, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012167915` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121466.47, 487244.6). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.57 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 19.96 m breed en heeft 3 lagen met 9 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pieter-jacobszdwarsstraat-79-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pieter-jacobszdwarsstraat-79-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 20.8 × 22.1 × 18.9 mm. De STL telt 1686 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pieter-jacobszdwarsstraat-79-amsterdam.json](pieter-jacobszdwarsstraat-79-amsterdam.json).
