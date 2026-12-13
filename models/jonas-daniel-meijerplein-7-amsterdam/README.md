# Jonas Daniël Meijerplein 7, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181882` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122176.58, 486716.85). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.70 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 15.24 m breed en heeft 1 lagen met 7 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-jonas-daniel-meijerplein-7-amsterdam.mjs` genereert de GLB, het catalogusbestand en `jonas-daniel-meijerplein-7-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 17.7 × 12.6 × 8 mm. De STL telt 620 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [jonas-daniel-meijerplein-7-amsterdam.json](jonas-daniel-meijerplein-7-amsterdam.json).
