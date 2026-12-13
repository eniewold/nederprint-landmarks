# De Balie, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168684` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120650.3, 486245.79). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.54 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De hoofdgevel heeft vijf vensterassen in het terugliggende middenstuk. Beide uitspringende zijrisalieten hebben per verdieping één brede, driedelige raampartij en een kleiner topvenster. De middenpartij heeft dubbele ramen, een ingangsfronton en drie dakkapellen. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 5 gevelvlakken uitgewerkt. Het eerste vlak is 18.85 m breed en heeft 2 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-kleine-gartmanplantsoen-10-amsterdam.mjs` genereert de GLB, het catalogusbestand en `kleine-gartmanplantsoen-10-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 53.1 × 41 × 19.9 mm. De STL telt 3778 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [kleine-gartmanplantsoen-10-amsterdam.json](kleine-gartmanplantsoen-10-amsterdam.json).
