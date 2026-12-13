# Sint Antoniesbreestraat 68–120, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012165560` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121842.5, 487105.73). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.11 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 13.08 m breed en heeft 5 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-sint-antoniesbreestraat-68120-amsterdam.mjs` genereert de GLB, het catalogusbestand en `sint-antoniesbreestraat-68120-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 30.1 × 58.5 × 16.2 mm. De STL telt 1134 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [sint-antoniesbreestraat-68120-amsterdam.json](sint-antoniesbreestraat-68120-amsterdam.json).
