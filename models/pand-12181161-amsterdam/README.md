# ARTIS · Vierkant verblijf met lichthof, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181161` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122903.95, 486588.73). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.88 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het centrale daklicht en de lage randbebouwing zijn apart uitgewerkt. De gevelindeling volgt het niveauverschil tussen publieksruimten en de lagere aanbouwen. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 12 gevelvlakken uitgewerkt. Het eerste vlak is 13.52 m breed en heeft 1 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12181161-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12181161-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 45.1 × 42.9 × 10.1 mm. De STL telt 1944 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12181161-amsterdam.json](pand-12181161-amsterdam.json).
