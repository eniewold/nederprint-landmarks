# Raamsteeg 4, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012171291` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121049.98, 487049.76). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.22 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 6.51 m breed en heeft 3 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-raamsteeg-4-amsterdam.mjs` genereert de GLB, het catalogusbestand en `raamsteeg-4-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 6.7 × 13.8 × 10.5 mm. De STL telt 556 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [raamsteeg-4-amsterdam.json](raamsteeg-4-amsterdam.json).
