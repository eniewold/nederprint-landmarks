# Pand 12181202, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181202` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122412.62, 487117.86). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.29 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN6. Bij dit kleine of ingesloten bouwdeel zijn de gevels gesloten gehouden. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12181202-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12181202-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 3.5 × 3.6 × 2.3 mm. De STL telt 12 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12181202-amsterdam.json](pand-12181202-amsterdam.json).
