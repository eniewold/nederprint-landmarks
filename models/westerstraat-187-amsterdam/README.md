# Voormalige school Westerstraat, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012253827` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120597.01, 487901.7). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.87 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De school heeft een lange gevel langs de Westerstraat met een smalle hogere travee, een haakse vleugel en drie dakopbouwen op de gemeten nokken. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 7 gevelvlakken uitgewerkt. Het eerste vlak is 57.62 m breed en heeft 4 lagen met 18 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-westerstraat-187-amsterdam.mjs` genereert de GLB, het catalogusbestand en `westerstraat-187-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 58.6 × 47.9 × 26.8 mm. De STL telt 6548 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [westerstraat-187-amsterdam.json](westerstraat-187-amsterdam.json).
