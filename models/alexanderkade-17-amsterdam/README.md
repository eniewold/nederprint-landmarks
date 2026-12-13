# Alexanderkade 17, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012242035` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123263.29, 486339.22). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.06 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De verdiepingen en venstermaten zijn per zichtbare gevel bepaald. Aan de achterzijde volgt het ritme de beschikbare breedte en dakvoet. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 10.36 m breed en heeft één laag met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-alexanderkade-17-amsterdam.mjs` genereert de GLB, het catalogusbestand en `alexanderkade-17-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 13.3 × 12.8 × 4.7 mm. De STL telt 384 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [alexanderkade-17-amsterdam.json](alexanderkade-17-amsterdam.json).
