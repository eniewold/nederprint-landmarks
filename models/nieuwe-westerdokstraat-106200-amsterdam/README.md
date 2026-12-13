# Nieuwe Westerdokstraat 106–200, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012165210` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121285.16, 488256.47). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.59 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 9 gevelvlakken uitgewerkt. Het eerste vlak is 28.48 m breed en heeft 5 lagen met 10 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwe-westerdokstraat-106200-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwe-westerdokstraat-106200-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 53.8 × 30.4 × 26.2 mm. De STL telt 3242 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwe-westerdokstraat-106200-amsterdam.json](nieuwe-westerdokstraat-106200-amsterdam.json).
