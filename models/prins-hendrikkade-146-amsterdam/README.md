# Prins Hendrikkade 146, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170249` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122260.36, 487356.64). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.46 m.

## Model

Het dak en de gevelvlakken volgen PDOK. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 6.31 m breed en heeft 4 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-prins-hendrikkade-146-amsterdam.mjs` genereert de GLB, het catalogusbestand en `prins-hendrikkade-146-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 27.6 × 29.5 × 17.6 mm. De STL telt 532 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [prins-hendrikkade-146-amsterdam.json](prins-hendrikkade-146-amsterdam.json).
