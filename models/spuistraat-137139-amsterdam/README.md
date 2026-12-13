# Magna Plaza, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012167578` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121158.08, 487422.72). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP -0.27 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De centrale toren aan de Spuistraat heeft een ingesnoerde spits. De twee slankere torens aan de Nieuwezijds Voorburgwal, de hoekspitsen, rondbogen en verticaal gelede traveeën zijn apart opgebouwd. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 9 gevelvlakken uitgewerkt. Het eerste vlak is 27.47 m breed en heeft 4 lagen met 8 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-spuistraat-137139-amsterdam.mjs` genereert de GLB, het catalogusbestand en `spuistraat-137139-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 56 × 80.8 × 55.8 mm. De STL telt 9460 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [spuistraat-137139-amsterdam.json](spuistraat-137139-amsterdam.json).
