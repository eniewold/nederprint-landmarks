# A.S. Onderwijzerhof 18–28, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012171840` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122057.89, 486655.87). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.28 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 14.3 m breed en heeft 3 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-a-s-onderwijzerhof-1828-amsterdam.mjs` genereert de GLB, het catalogusbestand en `a-s-onderwijzerhof-1828-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 23.7 × 19.3 × 12 mm. De STL telt 962 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [a-s-onderwijzerhof-1828-amsterdam.json](a-s-onderwijzerhof-1828-amsterdam.json).
