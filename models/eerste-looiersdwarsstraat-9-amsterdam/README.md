# Eerste Looiersdwarsstraat 9, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168880` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120520.38, 486950.99). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.49 m.

## Model

Het dak en de gevelvlakken volgen PDOK. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 15.06 m breed en heeft 3 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-eerste-looiersdwarsstraat-9-amsterdam.mjs` genereert de GLB, het catalogusbestand en `eerste-looiersdwarsstraat-9-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 13.1 × 18.1 × 12.4 mm. De STL telt 470 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [eerste-looiersdwarsstraat-9-amsterdam.json](eerste-looiersdwarsstraat-9-amsterdam.json).
