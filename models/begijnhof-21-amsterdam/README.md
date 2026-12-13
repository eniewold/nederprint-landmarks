# Begijnhof 21, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168143` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121126.54, 486998.84). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.27 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 5.51 m breed en heeft 3 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-begijnhof-21-amsterdam.mjs` genereert de GLB, het catalogusbestand en `begijnhof-21-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 10.7 × 8.8 × 13.5 mm. De STL telt 406 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

3DBAG, TU Delft en 3DGI, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. LoD 2.2-dakvlakken op huidige BAG-contour geknipt. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [begijnhof-21-amsterdam.json](begijnhof-21-amsterdam.json).
