# Nieuwezijds Voorburgwal 262, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175967` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121158.89, 487206.06). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.42 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Vijf assen met een bovenbouw in het midden. De trapgevel versmalt naar de nok en de vensters van de bovenste laag zijn korter. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 14.89 m breed en heeft 4 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwezijds-voorburgwal-262-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwezijds-voorburgwal-262-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 16.7 × 8.6 × 20.8 mm. De STL telt 1164 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwezijds-voorburgwal-262-amsterdam.json](nieuwezijds-voorburgwal-262-amsterdam.json).
