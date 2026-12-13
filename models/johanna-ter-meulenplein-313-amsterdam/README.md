# Louise Wentstraat 50–184, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170402` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123338.93, 486402.69). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.86 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Beide gebogen gevels zijn in korte vlakken verdeeld. De vensterbanden lopen mee met de kromming en sluiten aan op de hogere koppen. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 27 gevelvlakken uitgewerkt. Het eerste vlak is 14.89 m breed en heeft 5 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-johanna-ter-meulenplein-313-amsterdam.mjs` genereert de GLB, het catalogusbestand en `johanna-ter-meulenplein-313-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 44.4 × 103 × 16.4 mm. De STL telt 7892 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [johanna-ter-meulenplein-313-amsterdam.json](johanna-ter-meulenplein-313-amsterdam.json).
