# Foeliedwarsstraat 6–28, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012254590` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122521.81, 487087.26). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.71 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 6 gevelvlakken uitgewerkt. Het eerste vlak is 17.11 m breed en heeft 4 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-foeliedwarsstraat-628-amsterdam.mjs` genereert de GLB, het catalogusbestand en `foeliedwarsstraat-628-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 40.6 × 36.5 × 17.3 mm. De STL telt 4146 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [foeliedwarsstraat-628-amsterdam.json](foeliedwarsstraat-628-amsterdam.json).
