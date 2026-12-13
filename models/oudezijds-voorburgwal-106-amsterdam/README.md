# Oudezijds Voorburgwal 106, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012171952` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121573.43, 487410.77). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.15 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 8 gevelvlakken uitgewerkt. Het eerste vlak is 12.13 m breed en heeft 3 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-oudezijds-voorburgwal-106-amsterdam.mjs` genereert de GLB, het catalogusbestand en `oudezijds-voorburgwal-106-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 64.1 × 47.6 × 20.7 mm. De STL telt 2652 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [oudezijds-voorburgwal-106-amsterdam.json](oudezijds-voorburgwal-106-amsterdam.json).
