# Haarlemmer Houttuinen 19, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175209` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121294.08, 488193.52). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.98 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 6.07 m breed en heeft 3 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-haarlemmer-houttuinen-19-amsterdam.mjs` genereert de GLB, het catalogusbestand en `haarlemmer-houttuinen-19-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 20.9 × 21.2 × 11.6 mm. De STL telt 464 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

3DBAG, TU Delft en 3DGI, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. LoD 2.2-dakvlakken op huidige BAG-contour geknipt. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [haarlemmer-houttuinen-19-amsterdam.json](haarlemmer-houttuinen-19-amsterdam.json).
