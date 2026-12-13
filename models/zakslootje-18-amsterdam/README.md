# Zakslootje 18, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012182965` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121965.06, 487296.62). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.76 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 11.2 m breed en heeft 4 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-zakslootje-18-amsterdam.mjs` genereert de GLB, het catalogusbestand en `zakslootje-18-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 12.1 × 12.3 × 11.6 mm. De STL telt 564 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [zakslootje-18-amsterdam.json](zakslootje-18-amsterdam.json).
