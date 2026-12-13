# ARTIS · Lange kas aan de noordrand, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012169718` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122755.05, 486751.31). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.02 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Glasvlakken zijn vertaald naar een reeks schuine dakvlakken, evenwijdige nokken en brede verdiepte gevelopeningen. De dragende onderbouw en de dichte koppen volgen de gemeten dakrand. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 7 gevelvlakken uitgewerkt. Het eerste vlak is 56.94 m breed en heeft 1 lagen met 17 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12169718-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12169718-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 58.5 × 45.1 × 10.1 mm. De STL telt 2192 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12169718-amsterdam.json](pand-12169718-amsterdam.json).
