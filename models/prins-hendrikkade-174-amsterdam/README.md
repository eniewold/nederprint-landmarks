# Prins Hendrikkade 174, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181615` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122487.41, 487189.21). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.56 m.

## Model

Het dak en de gevelvlakken volgen PDOK. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 29.32 m breed en heeft 1 lagen met 13 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-prins-hendrikkade-174-amsterdam.mjs` genereert de GLB, het catalogusbestand en `prins-hendrikkade-174-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 26.3 × 39 × 16 mm. De STL telt 840 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [prins-hendrikkade-174-amsterdam.json](prins-hendrikkade-174-amsterdam.json).
