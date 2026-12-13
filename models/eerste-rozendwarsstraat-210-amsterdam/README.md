# Eerste Rozendwarsstraat 2–10, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012572099` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120475.39, 487357.74). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.58 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 27.06 m breed en heeft 3 lagen met 9 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-eerste-rozendwarsstraat-210-amsterdam.mjs` genereert de GLB, het catalogusbestand en `eerste-rozendwarsstraat-210-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 20.8 × 31 × 12.5 mm. De STL telt 1050 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [eerste-rozendwarsstraat-210-amsterdam.json](eerste-rozendwarsstraat-210-amsterdam.json).
