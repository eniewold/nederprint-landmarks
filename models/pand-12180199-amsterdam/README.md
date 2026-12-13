# Oudemanhuispoort · passage 0199, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180199` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121533.37, 486938.24). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.80 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Dit smalle bouwdeel hoort bij de passage. De boognis en de twee bovenlagen volgen de rooilijn van de aangrenzende panddelen. De doorgang is als een diepe nis uitgevoerd. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 2.94 m breed en heeft 3 lagen met één raamas. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12180199-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12180199-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 3.4 × 3.5 × 15.8 mm. De STL telt 344 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12180199-amsterdam.json](pand-12180199-amsterdam.json).
