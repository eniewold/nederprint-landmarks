# Rembrandthuis, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012182907` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121901.21, 486937.17). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.55 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Aan de Jodenbreestraat zijn de middeningang, de brede benedenvensters en het driehoekige fronton tussen twee schoorstenen uitgewerkt. De langskap volgt de schuine kavel. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 9.35 m breed en heeft 3 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-jodenbreestraat-4-amsterdam.mjs` genereert de GLB, het catalogusbestand en `jodenbreestraat-4-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 17.6 × 17.3 × 20 mm. De STL telt 896 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [jodenbreestraat-4-amsterdam.json](jodenbreestraat-4-amsterdam.json).
