# ARTIS · Dierenverblijf bij de noordelijke vijver, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181752` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123003.01, 486613.53). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.46 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De vensterindeling volgt de geknikte rooilijn en de lage delen van het verblijf. Brede doorgangen zijn als blinde bogen opgenomen. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 10 gevelvlakken uitgewerkt. Het eerste vlak is 23.18 m breed en heeft 1 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12181752-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12181752-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 36.1 × 30.5 × 9.9 mm. De STL telt 1902 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12181752-amsterdam.json](pand-12181752-amsterdam.json).
