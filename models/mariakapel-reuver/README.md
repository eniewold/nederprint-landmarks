# Onze-Lieve-Vrouw-van-Troostkapel (Reuver)

De kapel aan de Onderstehofweg is ook bekend als het Klaashofkapelke. De oudste vermelding dateert uit 1761. De kapel was gewijd aan Sint-Cornelius en is later aan Maria, Moeder van Troost toegewijd. De gemeente vermeldt de kapel onder monumentnummer 32. [Parochie Beesel via Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/reuver/kapel-o-l-vrouw-van-troost) · [Gemeentelijke monumentenlijst Beesel, p. 2](https://www.beesel.nl/data/downloadables/2/4/4/8/gemeentelijke-monumentenlijst-suki-versie-17122024.pdf#page=2)

## Plaats en hoogte

Het RD-anker ligt op X 204292 en Y 367495. De lokale X-as volgt de nok onder −21,29° ten opzichte van RD-oost. De ingang ligt aan het westnoordwestelijke uiteinde. Twee prentbriefkaarten tonen de oriëntatie van het portaal en de blinde kopgevel ten opzichte van de Onderste Hof. [Maas- en Swalmdal, voorzijde](https://maas-enswalmdal.nl/beeldbank/mediaviewer/assets_view.php?editid1=12329) · [Maas- en Swalmdal, achterzijde](https://maas-enswalmdal.nl/beeldbank/mediaviewer/assets_view.php?editid1=12328)

Het BAG-grondvlak bedraagt 11,72 m². De rechthoekige kern meet ongeveer 3,80 bij 2,77 m. De mediaan van het AHN-maaiveld langs de muren ligt rond NAP +22,25 m. In het AHN-oppervlaktemodel bedekken boomkronen het dak. De zadeldakvlakken en nok op NAP +26,38 m volgen daarom 3D BAG en zijn getoetst aan schuine foto's. Het model vervangt pand `NL.IMBAG.Pand.0889100000255928`. [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0889100000255928)

## Model op 1:1000

Twee hellende vlakken vormen het pannenzadeldak. De westnoordwestelijke topgevel heeft een hogere middentuit en twee verhoogde hoekpilasters. In de gevel komen de deur onder de segmentboog en het afzonderlijke ronde licht terug. De beide lange zijgevels hebben één halfrondgetoogd raam. Aan de achterkant zijn een lage tuit en de gemetselde hoeken gemodelleerd. De gewone PDOK-weergave toont het grondvolume en het zadeldak. De gemetselde bekroningen en de nissen maken de kapel op 1:1000 herkenbaar. [Schuine foto's van de kapel](https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw-van-Troostkapel_(Reuver))

De hoogten en profielen van de gemetselde bekroningen, het portaal, het ronde bovenlicht, de twee zijvensters en het overige gevelreliëf zijn uit foto's geschat. De voet van de hoekbekroningen is voor 1:1000 naar binnen verbreed. Het smalle ijzerwerk, afzonderlijke pannen en gevelletters zijn weggelaten.

De [GLB](mariakapel-reuver.glb) bevat één gesloten onderdeel `building:kapel`. De [catalogus-JSON](mariakapel-reuver.json) geeft de kaartplaatsing. De STL's hebben een vlakke voet. [Op 1:1000](mariakapel-reuver-1-1000.stl) meet de kapel 4,34 bij 3,36 bij 5,52 mm. [Op 1:100](mariakapel-reuver-1-100.stl) meet ze 43,40 bij 33,57 bij 55,20 mm.

## Controle

De vier schuine renders zijn naast de oorspronkelijke PDOK-tegel en de bijbehorende bronfoto’s bekeken. Voor de blinde achterkop bevestigt ook een interieurfoto de ligging van de gesloten achterwand. Op de kaart staat de kapel op het maaiveld naast de Onderstehofweg met de ingang aan de westnoordwestzijde. De landmarkschakelaar wisselt tussen de kapel en het PDOK-pand. De kapel valt volledig in een proefuitsnede van 100 bij 100 mm op 1:1000. De 3MF bevat geen steunonderdeel voor de kapel. [Controlekaart](http://127.0.0.1:3000/kaart/rd/204291.72/367495.31/1:380/1x1/0.55) · [Foto’s van Nicole Schmitz, LVR](https://www.kuladig.de/Objektansicht/KLD-267779)

```sh
node scripts/generate-mariakapel-reuver.mjs
```
