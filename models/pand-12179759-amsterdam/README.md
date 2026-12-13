# Pand 12179759, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012179759` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121186.25, 488025.45). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.55 m.

## Model

Het dak en de gevelvlakken volgen PDOK. Bij dit kleine of ingesloten bouwdeel zijn de gevels gesloten gehouden. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12179759-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12179759-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 5.4 × 8.7 × 4.5 mm. De STL telt 62 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12179759-amsterdam.json](pand-12179759-amsterdam.json).
