# Kleine Wittenburgerstraat 46–70, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180695` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123189.65, 487010.87). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.09 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 3.08 m breed en heeft 5 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-kleine-wittenburgerstraat-4670-amsterdam.mjs` genereert de GLB, het catalogusbestand en `kleine-wittenburgerstraat-4670-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 25.6 × 25.6 × 17.7 mm. De STL telt 822 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [kleine-wittenburgerstraat-4670-amsterdam.json](kleine-wittenburgerstraat-4670-amsterdam.json).
