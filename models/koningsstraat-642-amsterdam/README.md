# Koningsstraat 6–42, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012165620` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121930.18, 487279.45). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.63 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 46.36 m breed en heeft 4 lagen met 16 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-koningsstraat-642-amsterdam.mjs` genereert de GLB, het catalogusbestand en `koningsstraat-642-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 48.1 × 52.5 × 16.5 mm. De STL telt 1690 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [koningsstraat-642-amsterdam.json](koningsstraat-642-amsterdam.json).
