# ARTIS · Laag verblijf bij de kassen, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180679` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123162.23, 486435.51). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.81 m.

## Model

Het dak en de gevelvlakken volgen PDOK. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 6 gevelvlakken uitgewerkt. Het eerste vlak is 18.84 m breed en heeft 1 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12180679-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12180679-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 25.1 × 25.2 × 4.1 mm. De STL telt 1412 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12180679-amsterdam.json](pand-12180679-amsterdam.json).
