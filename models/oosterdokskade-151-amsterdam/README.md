# Oosterdokskade 151, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012164965` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122428.58, 487687.36). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.95 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 10.37 m breed en heeft 12 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-oosterdokskade-151-amsterdam.mjs` genereert de GLB, het catalogusbestand en `oosterdokskade-151-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 27.6 × 76.5 × 44.6 mm. De STL telt 7202 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [oosterdokskade-151-amsterdam.json](oosterdokskade-151-amsterdam.json).
