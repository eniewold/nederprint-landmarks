# Pand 100092398, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100100092398` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120837.23, 486233.7). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.11 m.

## Model

Het dak en de gevelvlakken volgen PDOK. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 3.5 m breed en heeft 4 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-100092398-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-100092398-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 3.6 × 3.7 × 13.9 mm. De STL telt 140 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-100092398-amsterdam.json](pand-100092398-amsterdam.json).
