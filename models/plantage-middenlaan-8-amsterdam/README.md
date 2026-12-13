# Plantage Middenlaan 8, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170503` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122486.8, 486659.49). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.69 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er is één gevelvlak uitgewerkt. Het eerste vlak is 15.53 m breed en heeft 3 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-plantage-middenlaan-8-amsterdam.mjs` genereert de GLB, het catalogusbestand en `plantage-middenlaan-8-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 22.4 × 23.3 × 18.9 mm. De STL telt 1054 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [plantage-middenlaan-8-amsterdam.json](plantage-middenlaan-8-amsterdam.json).
