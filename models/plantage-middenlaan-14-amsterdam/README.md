# Plantage Middenlaan 14, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012164948` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122511.3, 486627.88). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.62 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 13 gevelvlakken uitgewerkt. Het eerste vlak is 18.32 m breed en heeft 6 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-plantage-middenlaan-14-amsterdam.mjs` genereert de GLB, het catalogusbestand en `plantage-middenlaan-14-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 43.5 × 53.5 × 24.6 mm. De STL telt 4548 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [plantage-middenlaan-14-amsterdam.json](plantage-middenlaan-14-amsterdam.json).
