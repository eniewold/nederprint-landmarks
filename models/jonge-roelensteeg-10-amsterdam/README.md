# Jonge Roelensteeg 10, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012167527` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121220.96, 487255.22). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.05 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 9.59 m breed en heeft 3 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-jonge-roelensteeg-10-amsterdam.mjs` genereert de GLB, het catalogusbestand en `jonge-roelensteeg-10-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 32.4 × 19.4 × 17.2 mm. De STL telt 1428 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [jonge-roelensteeg-10-amsterdam.json](jonge-roelensteeg-10-amsterdam.json).
