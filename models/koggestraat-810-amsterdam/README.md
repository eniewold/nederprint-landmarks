# Koggestraat 8–10, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012179419` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121378.8, 487861.22). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.24 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 11.41 m breed en heeft 4 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-koggestraat-810-amsterdam.mjs` genereert de GLB, het catalogusbestand en `koggestraat-810-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 15.6 × 16.9 × 17.6 mm. De STL telt 770 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [koggestraat-810-amsterdam.json](koggestraat-810-amsterdam.json).
