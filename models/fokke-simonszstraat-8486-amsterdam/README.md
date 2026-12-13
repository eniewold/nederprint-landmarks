# Fokke Simonszstraat 84–86, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012179981` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121467.78, 485913.39). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.24 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 6.93 m breed en heeft 4 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-fokke-simonszstraat-8486-amsterdam.mjs` genereert de GLB, het catalogusbestand en `fokke-simonszstraat-8486-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 8.5 × 14.8 × 16.4 mm. De STL telt 722 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [fokke-simonszstraat-8486-amsterdam.json](fokke-simonszstraat-8486-amsterdam.json).
