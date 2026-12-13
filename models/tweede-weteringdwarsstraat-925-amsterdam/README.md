# Tweede Weteringdwarsstraat 9–25, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012177617` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120996.41, 486106.79). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.60 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 6 gevelvlakken uitgewerkt. Het eerste vlak is 18.85 m breed en heeft 4 lagen met 9 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-tweede-weteringdwarsstraat-925-amsterdam.mjs` genereert de GLB, het catalogusbestand en `tweede-weteringdwarsstraat-925-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 59.8 × 48.5 × 16.9 mm. De STL telt 5086 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [tweede-weteringdwarsstraat-925-amsterdam.json](tweede-weteringdwarsstraat-925-amsterdam.json).
