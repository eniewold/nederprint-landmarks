# Weesperstraat 284–386, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012169731` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122209.85, 486344.8). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.27 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 9 gevelvlakken uitgewerkt. Het eerste vlak is 21.26 m breed en heeft 11 lagen met 7 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-weesperstraat-284386-amsterdam.mjs` genereert de GLB, het catalogusbestand en `weesperstraat-284386-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 28 × 36.7 × 40.4 mm. De STL telt 5132 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [weesperstraat-284386-amsterdam.json](weesperstraat-284386-amsterdam.json).
