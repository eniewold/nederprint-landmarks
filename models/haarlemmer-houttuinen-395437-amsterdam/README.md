# Haarlemmer Houttuinen 395–437, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012167813` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120988.74, 488459.24). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.29 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 8 gevelvlakken uitgewerkt. Het eerste vlak is 18.49 m breed en heeft 1 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-haarlemmer-houttuinen-395437-amsterdam.mjs` genereert de GLB, het catalogusbestand en `haarlemmer-houttuinen-395437-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 35.2 × 28.1 × 14.8 mm. De STL telt 2062 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

3DBAG, TU Delft en 3DGI, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. LoD 2.2-dakvlakken op huidige BAG-contour geknipt. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [haarlemmer-houttuinen-395437-amsterdam.json](haarlemmer-houttuinen-395437-amsterdam.json).
