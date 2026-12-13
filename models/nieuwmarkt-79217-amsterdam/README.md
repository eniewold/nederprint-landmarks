# Nieuwmarkt 79–217, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012183063` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121864.2, 487190.81). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.96 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 13 gevelvlakken uitgewerkt. Het eerste vlak is 23.09 m breed en heeft 4 lagen met 10 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwmarkt-79217-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwmarkt-79217-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 18.5 × 62.9 × 20.7 mm. De STL telt 3636 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwmarkt-79217-amsterdam.json](nieuwmarkt-79217-amsterdam.json).
