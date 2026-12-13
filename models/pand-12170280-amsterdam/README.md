# ARTIS · Historisch verblijf met dwarskap, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170280` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123047.42, 486586.68). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.93 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De vensterindeling volgt de geknikte rooilijn en de lage delen van het verblijf. Brede doorgangen zijn als blinde bogen opgenomen. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 8 gevelvlakken uitgewerkt. Het eerste vlak is 15.3 m breed en heeft 1 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12170280-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12170280-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 41.1 × 29.2 × 9.1 mm. De STL telt 1900 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12170280-amsterdam.json](pand-12170280-amsterdam.json).
