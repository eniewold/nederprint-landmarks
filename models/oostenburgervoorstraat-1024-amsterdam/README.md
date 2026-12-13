# Oostenburgervoorstraat 10–24, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170581` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123448.34, 486980.65). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.95 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 14.04 m breed en heeft 4 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-oostenburgervoorstraat-1024-amsterdam.mjs` genereert de GLB, het catalogusbestand en `oostenburgervoorstraat-1024-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 19.4 × 19.3 × 13.6 mm. De STL telt 388 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [oostenburgervoorstraat-1024-amsterdam.json](oostenburgervoorstraat-1024-amsterdam.json).
