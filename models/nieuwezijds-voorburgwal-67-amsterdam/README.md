# Voormalige drukkerij De Tijd, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168268` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121356.73, 487624.12). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.91 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De drukkerij heeft een gelede straatwand met topgevel en een terugliggende dakopbouw. De langgerekte zijvleugels hebben brede vensters met horizontale banden. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 8 gevelvlakken uitgewerkt. Het eerste vlak is 24.05 m breed en heeft 4 lagen met 7 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwezijds-voorburgwal-67-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwezijds-voorburgwal-67-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 55.4 × 30.8 × 23.7 mm. De STL telt 4840 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwezijds-voorburgwal-67-amsterdam.json](nieuwezijds-voorburgwal-67-amsterdam.json).
