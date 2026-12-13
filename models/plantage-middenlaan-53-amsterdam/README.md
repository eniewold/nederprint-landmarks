# ARTIS · Aquarium, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170226` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123035.5, 486403.23). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.04 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De twee hogere eindpaviljoens, het uitspringende middenrisaliet en de halfronde oostelijke zaal vormen samen het Aquarium. De twee langszijden hebben elk een eigen reeks vensters. De middenkap, dakranden en lichtstraat zijn op de dwarsprofielen afgestemd. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 15 gevelvlakken uitgewerkt. Het eerste vlak is 14.94 m breed en heeft 2 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-plantage-middenlaan-53-amsterdam.mjs` genereert de GLB, het catalogusbestand en `plantage-middenlaan-53-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 80.1 × 56.9 × 17.1 mm. De STL telt 6390 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [plantage-middenlaan-53-amsterdam.json](plantage-middenlaan-53-amsterdam.json).
