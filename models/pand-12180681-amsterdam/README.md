# ARTIS · Kassen aan de Plantage Muidergracht, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180681` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123215.56, 486489.94). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +3.64 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Glasvlakken zijn vertaald naar een reeks schuine dakvlakken, evenwijdige nokken en brede verdiepte gevelopeningen. De dragende onderbouw en de dichte koppen volgen de gemeten dakrand. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 9 gevelvlakken uitgewerkt. Het eerste vlak is 47.69 m breed en heeft 1 lagen met 14 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12180681-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12180681-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 49.9 × 63.5 × 9 mm. De STL telt 2018 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12180681-amsterdam.json](pand-12180681-amsterdam.json).
