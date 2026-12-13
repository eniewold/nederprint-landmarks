# Nieuwe Spaarpotsteeg 2, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175821` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121193.83, 487585.08). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.65 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 16.77 m breed en heeft 2 lagen met 8 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwe-spaarpotsteeg-2-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwe-spaarpotsteeg-2-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 20 × 12.4 × 17.4 mm. De STL telt 1194 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwe-spaarpotsteeg-2-amsterdam.json](nieuwe-spaarpotsteeg-2-amsterdam.json).
