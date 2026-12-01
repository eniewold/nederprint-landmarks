# Sint-Jacobus de Meerderekerk (Roosteren)

De neoclassicistische waterstaatskerk aan de Maasheuvel werd in 1843 gebouwd naar ontwerp van J.H.J. Dumoulin. Zij volgde de middeleeuwse parochiekerk van Oud-Roosteren op. Oorlogsschade is in 1946 hersteld. Het kerkgebouw is rijksmonument 28656. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/28656) · [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/roosteren/jacobus-de-meerdere) · [Parochievisie, p. 6](https://echtsusteren.bestuurlijkeinformatie.nl/Document/View/c4b06ecf-a5b6-4245-ae6d-69d3e1fc5f42#page=6)

## Plaats en maatvoering

Het RD-anker ligt op X 185082 en Y 343848. De lokale X-as volgt de hoofdnok van de zuidzuidoostelijke torengevel naar het noordnoordwestelijke koor, onder +106,94° ten opzichte van RD-oost. De kerk met toren en koor heeft een BAG-grondslag van 603,37 m². De schipnok ligt rond NAP +44,3 m en de dakgoten rond NAP +37,8 m. Het model vervangt pand `NL.IMBAG.Pand.1711100000019015`. [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1711100000019015) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)

## Model

Het zadeldak overspant het schip en de zijbeuken. Bij het koor volgt de kap de ronde apsis. De gevels krijgen rondbogige spaarvelden, vensternissen en een ingebouwde vierkante toren met ingesnoerde spits. De foto's en dronebeelden tonen de onderlinge ligging van de toren, de dakschilden en de aanbouwen in beide kooroksels. [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/roosteren/jacobus-de-meerdere) · [Dronebeelden uit 2019](https://www.youtube.com/watch?v=DvDZIfwILsA)

Het referentiemaaiveld ligt op NAP +28,67 m. Het AHN meet de spits tot NAP +63,22 m. Verlenging van de gemeten dakhelling geeft een leien top op NAP +64,05 m. De torenkroon, maat en diepte van de wijzerplaatnissen, galmnissen, rondbogen en portalen zijn uit foto's geschat. Het koor volgt een cirkelboog met een straal van circa 4,84 m. De schoorsteen bij het koor is zichtbaar op foto's en herkenbaar in de hoogtegegevens. De twee aanbouwen hebben eigen dakvlakken. Aan de westzuidwestzijde heeft de platte uitbreiding twee dakhoogtes. [Databank Kerkgebouwen in Limburg, gevel- en koorfoto's](https://www.kerkgebouwen-in-limburg.nl/kerken/roosteren/jacobus-de-meerdere)

De spits versmalt naar een eindvlak van 0,90 m tussen de vlakke zijden. Het fijne metaalwerk, de galmlamellen en de afzonderlijke tuinmuur buiten het BAG-pand zijn weggelaten.

## Controle

Vier renders van het model zijn vanuit dezelfde standpunten naast PDOK en foto’s gelegd. De dronebeelden vullen het zicht op de daken en de achterste travee aan. Op de 3D-kaart is de vervanging met de landmarkoptie aan en uit gecontroleerd. De projectie dekt 99,88% van de BAG-contour. In de vergelijking met AHN valt 87,33% van de 2.400 gezamenlijke cellen binnen 1 m en 91,71% binnen 2 m. [Controlekaart](http://127.0.0.1:3000/kaart/rd/185081.67/343847.87/1:380/1x1/0.34)

De proefexport op 1:1000 van 100 × 100 mm bevat de hele kerk tussen X 34,82 en 64,83 mm en Y 29,94 en 66,85 mm. De spits bereikt Z 38,15 mm inclusief terrein en kaartvoet. De 3MF bevat geen steunonderdeel voor de kerk. Het losse STL-bestand vormt één gesloten volume van 38,10 × 20,47 × 35,88 mm met 5.184 driehoeken. Bambu Studio maakte 179 lagen met het P1S PLA-profiel, een mondstuk van 0,4 mm en laaghoogte van 0,2 mm. De slicer gaf geen waarschuwingen en gebruikte geen steun.

```sh
node scripts/generate-sint-jacobus-de-meerderekerk-roosteren.mjs
```
