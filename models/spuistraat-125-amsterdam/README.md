# Spuistraat 125, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175745` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121177.23, 487509.17). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.92 m.

## Model

Het dak en de gevelvlakken volgen PDOK. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 4.05 m breed en heeft 4 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-spuistraat-125-amsterdam.mjs` genereert de GLB, het catalogusbestand en `spuistraat-125-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 8.6 × 4.9 × 13.1 mm. De STL telt 156 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [spuistraat-125-amsterdam.json](spuistraat-125-amsterdam.json).
