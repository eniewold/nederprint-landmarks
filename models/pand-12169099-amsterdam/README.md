# ARTIS · Grote hal in het oostelijke parkdeel, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012169099` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123133.18, 486505.8). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.24 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het centrale daklicht en de lage randbebouwing zijn apart uitgewerkt. De gevelindeling volgt het niveauverschil tussen publieksruimten en de lagere aanbouwen. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 11 gevelvlakken uitgewerkt. Het eerste vlak is 37.12 m breed en heeft 1 lagen met 9 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12169099-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12169099-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 48 × 48.1 × 14.8 mm. De STL telt 3380 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12169099-amsterdam.json](pand-12169099-amsterdam.json).
