# Nieuwe Jonkerstraat 50–60, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012171698` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122040.47, 487338.15). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.61 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 47.23 m breed en heeft 1 lagen met 21 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwe-jonkerstraat-5060-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwe-jonkerstraat-5060-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 52.3 × 51.5 × 8.6 mm. De STL telt 1782 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwe-jonkerstraat-5060-amsterdam.json](nieuwe-jonkerstraat-5060-amsterdam.json).
