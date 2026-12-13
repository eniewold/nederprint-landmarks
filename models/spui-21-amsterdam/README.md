# Maagdenhuis, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012167925` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121152.66, 486850.68). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.77 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De Spuigevel heeft een middenentree, afzonderlijke natuursteenbanden en een hoge vensterreeks. Vier schoorstenen en de schuine lichtstraten boven de binnenplaats zijn als bouwdelen opgezet. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 5 gevelvlakken uitgewerkt. Het eerste vlak is 35.36 m breed en heeft 4 lagen met 11 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-spui-21-amsterdam.mjs` genereert de GLB, het catalogusbestand en `spui-21-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 45.2 × 56.2 × 30.8 mm. De STL telt 7858 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [spui-21-amsterdam.json](spui-21-amsterdam.json).
