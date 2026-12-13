# Nieuwezijds Armsteeg 15–105, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170942` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121543.53, 487788.17). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.72 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 49.81 m breed en heeft 1 lagen met 17 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwezijds-armsteeg-15105-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwezijds-armsteeg-15105-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 52.4 × 29.8 × 25.8 mm. De STL telt 848 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwezijds-armsteeg-15105-amsterdam.json](nieuwezijds-armsteeg-15105-amsterdam.json).
