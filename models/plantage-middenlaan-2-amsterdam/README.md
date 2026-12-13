# Hortus Botanicus · Hugo de Vries-laboratorium, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170497` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122382.11, 486684.6). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.40 m.

## Model

Het dak en de gevelvlakken volgen PDOK. Het middenblok heeft drie groepen van drie traveeën, met een hoger portiek. De beide lagere zijvleugels hebben elk vijf traveeën. De twee daken aan de tuinzijde dragen afzonderlijke rijen verhoogde lichtkappen. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 19 gevelvlakken uitgewerkt. Het eerste vlak is 17.78 m breed en heeft 2 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-plantage-middenlaan-2-amsterdam.mjs` genereert de GLB, het catalogusbestand en `plantage-middenlaan-2-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 92.4 × 31.5 × 20.7 mm. De STL telt 7224 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [plantage-middenlaan-2-amsterdam.json](plantage-middenlaan-2-amsterdam.json).
