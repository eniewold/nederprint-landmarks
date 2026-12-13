# ARTIS · Gebogen verblijf aan het Entrepotdok, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180496` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123019.54, 486632.62). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.81 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De vensterindeling volgt de geknikte rooilijn en de lage delen van het verblijf. Brede doorgangen zijn als blinde bogen opgenomen. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 11 gevelvlakken uitgewerkt. Het eerste vlak is 23.17 m breed en heeft 1 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-bij-entrepotdok-180496-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-bij-entrepotdok-180496-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 31.8 × 26.1 × 5.7 mm. De STL telt 1522 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-bij-entrepotdok-180496-amsterdam.json](pand-bij-entrepotdok-180496-amsterdam.json).
