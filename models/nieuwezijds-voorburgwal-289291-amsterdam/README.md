# Nieuwezijds Voorburgwal 289–291, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012167518` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121210.61, 487145.49). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.79 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De raamnissen en de entree zijn afgestemd op de beschikbare gevelbreedte en de kapvoet. Het bovenste venster ligt in de halsgevel. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 8.33 m breed en heeft 3 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als halsgevel.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwezijds-voorburgwal-289291-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwezijds-voorburgwal-289291-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 14.1 × 12.9 × 22.1 mm. De STL telt 878 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwezijds-voorburgwal-289291-amsterdam.json](nieuwezijds-voorburgwal-289291-amsterdam.json).
