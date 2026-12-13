# Kleine Wittenburgerstraat 317–365, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170653` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123395.6, 487265.45). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.23 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 8 gevelvlakken uitgewerkt. Het eerste vlak is 40.39 m breed en heeft 4 lagen met 14 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-kleine-wittenburgerstraat-317365-amsterdam.mjs` genereert de GLB, het catalogusbestand en `kleine-wittenburgerstraat-317365-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 63.9 × 55.8 × 14.5 mm. De STL telt 3606 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [kleine-wittenburgerstraat-317365-amsterdam.json](kleine-wittenburgerstraat-317365-amsterdam.json).
