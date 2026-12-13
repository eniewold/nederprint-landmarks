# Entrepotdok 128–145, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180530` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123269.48, 486607.91). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.55 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De terugliggende glaspuien aan het Entrepotdok en de kozijnvakken aan de andere zijde volgen de afzonderlijke penanten. De blinde woningscheidende zijwanden blijven dicht. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 10 gevelvlakken uitgewerkt. Het eerste vlak is 4.62 m breed en heeft 4 lagen met één raamas. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-entrepotdok-128145-amsterdam.mjs` genereert de GLB, het catalogusbestand en `entrepotdok-128145-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 32.7 × 31.6 × 22.5 mm. De STL telt 1716 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [entrepotdok-128145-amsterdam.json](entrepotdok-128145-amsterdam.json).
