# Prins Hendrikkade 189, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181566` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122589.42, 487092.03). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.61 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 5 gevelvlakken uitgewerkt. Het eerste vlak is 38.42 m breed en heeft 5 lagen met 17 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-prins-hendrikkade-189-amsterdam.mjs` genereert de GLB, het catalogusbestand en `prins-hendrikkade-189-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 55.8 × 54.3 × 28.6 mm. De STL telt 6234 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [prins-hendrikkade-189-amsterdam.json](prins-hendrikkade-189-amsterdam.json).
