# Pand 12177904, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012177904` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121818.11, 487443.16). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.56 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. Bij dit kleine of ingesloten bouwdeel zijn de gevels gesloten gehouden. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12177904-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12177904-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 6.7 × 6.9 × 2.6 mm. De STL telt 32 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12177904-amsterdam.json](pand-12177904-amsterdam.json).
