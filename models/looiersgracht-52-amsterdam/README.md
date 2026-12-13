# Looiersgracht 52, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170067` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120518.47, 486880.28). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.07 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 7.2 m breed en heeft 3 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-looiersgracht-52-amsterdam.mjs` genereert de GLB, het catalogusbestand en `looiersgracht-52-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 19.9 × 21.1 × 10.2 mm. De STL telt 164 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [looiersgracht-52-amsterdam.json](looiersgracht-52-amsterdam.json).
