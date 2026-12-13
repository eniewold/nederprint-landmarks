# Grote Bickersstraat 74, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012167587` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121146.75, 488822.78). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.05 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 6 gevelvlakken uitgewerkt. Het eerste vlak is 17.38 m breed en heeft 8 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-grote-bickersstraat-74-amsterdam.mjs` genereert de GLB, het catalogusbestand en `grote-bickersstraat-74-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 30.6 × 39.2 × 29.4 mm. De STL telt 4942 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [grote-bickersstraat-74-amsterdam.json](grote-bickersstraat-74-amsterdam.json).
