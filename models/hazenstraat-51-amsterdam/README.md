# Hazenstraat 51, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100100093070` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120493.77, 487016.11). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.32 m.

## Model

Het dak en de gevelvlakken volgen PDOK. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 5.62 m breed en heeft 2 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-hazenstraat-51-amsterdam.mjs` genereert de GLB, het catalogusbestand en `hazenstraat-51-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 13 × 9.5 × 14.1 mm. De STL telt 246 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [hazenstraat-51-amsterdam.json](hazenstraat-51-amsterdam.json).
