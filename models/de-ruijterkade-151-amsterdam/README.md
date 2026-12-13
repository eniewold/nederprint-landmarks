# De Ruijterkade 151, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170698` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122453.78, 487862.5). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.45 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 5 gevelvlakken uitgewerkt. Het eerste vlak is 68.71 m breed en heeft 1 lagen met 12 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-de-ruijterkade-151-amsterdam.mjs` genereert de GLB, het catalogusbestand en `de-ruijterkade-151-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 73.8 × 44.3 × 3.8 mm. De STL telt 1804 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [de-ruijterkade-151-amsterdam.json](de-ruijterkade-151-amsterdam.json).
