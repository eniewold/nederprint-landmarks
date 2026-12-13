# Nieuwezijds Voorburgwal 350–352, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175036` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121069.21, 486902.97). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.42 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 10.35 m breed en heeft 5 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwezijds-voorburgwal-350352-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwezijds-voorburgwal-350352-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 20.6 × 16.2 × 21.1 mm. De STL telt 2174 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwezijds-voorburgwal-350352-amsterdam.json](nieuwezijds-voorburgwal-350352-amsterdam.json).
