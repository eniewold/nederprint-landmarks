# Tweede Leeghwaterstraat 5, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180866` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123926.47, 487031.27). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.02 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 6.79 m breed en heeft 3 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-tweede-leeghwaterstraat-5-12180866-amsterdam.mjs` genereert de GLB, het catalogusbestand en `tweede-leeghwaterstraat-5-12180866-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 17.5 × 17.4 × 13.1 mm. De STL telt 658 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [tweede-leeghwaterstraat-5-12180866-amsterdam.json](tweede-leeghwaterstraat-5-12180866-amsterdam.json).
