# Plantage Kerklaan 22, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170488` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122606.87, 486549.2). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.58 m.

## Model

Het dak en de gevelvlakken volgen PDOK. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 5.0 m breed en heeft 5 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-plantage-kerklaan-22-amsterdam.mjs` genereert de GLB, het catalogusbestand en `plantage-kerklaan-22-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 20.1 × 14.4 × 18.8 mm. De STL telt 748 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [plantage-kerklaan-22-amsterdam.json](plantage-kerklaan-22-amsterdam.json).
