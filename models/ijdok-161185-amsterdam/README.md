# IJdok 161–185, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012239300` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121518.08, 488569.67). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +4.45 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 18.02 m breed en heeft 13 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-ijdok-161185-amsterdam.mjs` genereert de GLB, het catalogusbestand en `ijdok-161185-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 41.6 × 47.2 × 42.8 mm. De STL telt 4592 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [ijdok-161185-amsterdam.json](ijdok-161185-amsterdam.json).
