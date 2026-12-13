# Plantage Muidergracht 27, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181358` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122476.94, 486574.79). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.39 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 5.05 m breed en heeft 5 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-plantage-muidergracht-27-amsterdam.mjs` genereert de GLB, het catalogusbestand en `plantage-muidergracht-27-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 13 × 15.1 × 20.1 mm. De STL telt 852 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [plantage-muidergracht-27-amsterdam.json](plantage-muidergracht-27-amsterdam.json).
