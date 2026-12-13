# Voormalig Telegraafgebouw, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012253832` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121224.22, 487200.81). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.69 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De hoofdbouw heeft een betonskelet met brede glasvelden en een terugliggende bovenverdieping. De hoekmast, de lagere vleugels en de vensterstroken zijn afzonderlijk gevormd. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 13 gevelvlakken uitgewerkt. Het eerste vlak is 45.9 m breed en heeft 6 lagen met 10 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwezijds-voorburgwal-223225-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwezijds-voorburgwal-223225-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 47.8 × 55.2 × 62.5 mm. De STL telt 5600 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwezijds-voorburgwal-223225-amsterdam.json](nieuwezijds-voorburgwal-223225-amsterdam.json).
