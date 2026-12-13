# Pand 12170237, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170237` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122842.17, 487448.5). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.28 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 14 gevelvlakken uitgewerkt. Het eerste vlak is 33.69 m breed en heeft 6 lagen met 11 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12170237-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12170237-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 108.2 × 96.2 × 20.9 mm. De STL telt 7546 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12170237-amsterdam.json](pand-12170237-amsterdam.json).
