# Dwars Spinhuissteeg 2, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012171183` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121638.03, 487069.53). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.81 m.

## Model

Het dak en de gevelvlakken volgen PDOK. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 17.06 m breed en heeft 3 lagen met 8 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-dwars-spinhuissteeg-2-amsterdam.mjs` genereert de GLB, het catalogusbestand en `dwars-spinhuissteeg-2-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 22.6 × 20.9 × 14.4 mm. De STL telt 692 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [dwars-spinhuissteeg-2-amsterdam.json](dwars-spinhuissteeg-2-amsterdam.json).
