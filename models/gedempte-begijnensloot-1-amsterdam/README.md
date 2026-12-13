# Burgerweeshuis, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168198` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121177.3, 487046.1). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.77 m.

## Model

Het dak en de gevelvlakken volgen BAG en AHN. De lange buitengevel heeft twee hoge vensterlagen, onderbroken door de toegangen. De lage hofvleugels, dakkapellen en gemetselde schoorstenen staan op de afzonderlijke kappen. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 56 gevelvlakken uitgewerkt. Het eerste vlak is 58.86 m breed en heeft 2 lagen met 21 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-gedempte-begijnensloot-1-amsterdam.mjs` genereert de GLB, het catalogusbestand en `gedempte-begijnensloot-1-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 106.4 × 82.7 × 19.4 mm. De STL telt 21058 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [gedempte-begijnensloot-1-amsterdam.json](gedempte-begijnensloot-1-amsterdam.json).
