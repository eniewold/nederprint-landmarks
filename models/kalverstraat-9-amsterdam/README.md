# Kalverstraat 9, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175385` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121293.06, 487276.03). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.74 m.

## Model

Het dak en de gevelvlakken volgen PDOK. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 4.35 m breed en heeft 3 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-kalverstraat-9-amsterdam.mjs` genereert de GLB, het catalogusbestand en `kalverstraat-9-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 26.1 × 5.4 × 14.8 mm. De STL telt 340 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [kalverstraat-9-amsterdam.json](kalverstraat-9-amsterdam.json).
