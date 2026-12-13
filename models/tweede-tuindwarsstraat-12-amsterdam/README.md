# Tweede Tuindwarsstraat 12, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012172898` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120577.32, 487809.06). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.68 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 7.86 m breed en heeft 2 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-tweede-tuindwarsstraat-12-amsterdam.mjs` genereert de GLB, het catalogusbestand en `tweede-tuindwarsstraat-12-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 23.2 × 15 × 14.1 mm. De STL telt 398 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [tweede-tuindwarsstraat-12-amsterdam.json](tweede-tuindwarsstraat-12-amsterdam.json).
