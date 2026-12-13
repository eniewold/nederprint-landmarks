# Prins Hendrikkade 144, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170246` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122251.48, 487365.63). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.46 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 6.25 m breed en heeft 4 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-prins-hendrikkade-144-amsterdam.mjs` genereert de GLB, het catalogusbestand en `prins-hendrikkade-144-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 27.6 × 29.7 × 18.3 mm. De STL telt 660 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [prins-hendrikkade-144-amsterdam.json](prins-hendrikkade-144-amsterdam.json).
