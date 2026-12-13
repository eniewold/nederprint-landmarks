# Voormalige Stadstimmertuin 2, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012182001` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122179.24, 486030.26). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.47 m.

## Model

Het dak en de gevelvlakken volgen PDOK. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 9 gevelvlakken uitgewerkt. Het eerste vlak is 35.88 m breed en heeft 6 lagen met 16 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-voormalige-stadstimmertuin-2-amsterdam.mjs` genereert de GLB, het catalogusbestand en `voormalige-stadstimmertuin-2-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 42.4 × 31.3 × 21.5 mm. De STL telt 2822 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [voormalige-stadstimmertuin-2-amsterdam.json](voormalige-stadstimmertuin-2-amsterdam.json).
