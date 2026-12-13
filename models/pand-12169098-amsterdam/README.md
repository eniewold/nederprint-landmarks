# ARTIS · De Volharding, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012169098` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123075.95, 486532.62). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.75 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De Volharding heeft twee lange vleugels onder één doorgaande nok. De hogere middenbouw heeft een eigen schildkap, verticale lisenen en een verhoogde entree. De vensterassen van beide lange zijden zijn op de vleugelbreedtes afgestemd. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 8 gevelvlakken uitgewerkt. Het eerste vlak is 32.3 m breed en heeft 2 lagen met 10 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12169098-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12169098-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 49.6 × 73.8 × 21.5 mm. De STL telt 6076 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12169098-amsterdam.json](pand-12169098-amsterdam.json).
