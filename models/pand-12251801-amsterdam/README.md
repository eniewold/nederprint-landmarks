# Pand 12251801, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012251801` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121461.59, 486041.61). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.77 m.

## Model

Het dak en de gevelvlakken volgen PDOK. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 4.12 m breed en heeft 4 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12251801-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12251801-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 4.6 × 3.7 × 12.4 mm. De STL telt 76 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12251801-amsterdam.json](pand-12251801-amsterdam.json).
