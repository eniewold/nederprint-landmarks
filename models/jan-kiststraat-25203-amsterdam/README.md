# Jan Kiststraat 25–203, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012252819` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123662.38, 487204.93). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.69 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 28.4 m breed en heeft 15 lagen met 10 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-jan-kiststraat-25203-amsterdam.mjs` genereert de GLB, het catalogusbestand en `jan-kiststraat-25203-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 35.7 × 35.6 × 49.3 mm. De STL telt 6158 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [jan-kiststraat-25203-amsterdam.json](jan-kiststraat-25203-amsterdam.json).
