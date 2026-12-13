# Rapenburgerstraat 202–218, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012182647` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122276.91, 486880.92). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +3.08 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 15.97 m breed en heeft 4 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-rapenburgerstraat-202218-amsterdam.mjs` genereert de GLB, het catalogusbestand en `rapenburgerstraat-202218-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 20.4 × 19.5 × 16.3 mm. De STL telt 1246 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [rapenburgerstraat-202218-amsterdam.json](rapenburgerstraat-202218-amsterdam.json).
