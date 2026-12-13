# Jonge Roelensteeg 16, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175960` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121212.17, 487243.53). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.65 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er is één gevelvlak uitgewerkt. Het eerste vlak is 3.31 m breed en heeft 3 lagen met één raamas. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-jonge-roelensteeg-16-amsterdam.mjs` genereert de GLB, het catalogusbestand en `jonge-roelensteeg-16-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 5.1 × 6.7 × 13.2 mm. De STL telt 290 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [jonge-roelensteeg-16-amsterdam.json](jonge-roelensteeg-16-amsterdam.json).
