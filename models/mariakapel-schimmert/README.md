# Mariakapel op Kruis (Schimmert)

De bakstenen wegkapel aan Bekerbaan 59 staat op de kruising met de Kruisstraat en Trichterweg. De Jonkheid bouwde de huidige kapel in 1937 naar een tekening van J. Ritsen. De voorganger moest wijken voor de verbreding van de weg. De kapel is in 1999 opgeknapt. [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/kruis-schimmert/mariakapel-kruis-schimmert) · [Monumenten Inventarisatie Project, p. 138](https://020apps.nl/mip/beschrijvingen/Mijnstreek.pdf#page=138)

## Plaats en maatvoering

Het RD-anker ligt op X 184982 en Y 324101. De lokale X-as volgt de hoofdnok van de noordnoordoostelijke ingang naar het zuidzuidwestelijke koor, onder −112,0° ten opzichte van RD-oost. De BAG-grondslag van 9,93 m² omvat de rechthoekige kapel, de driezijdige sluiting en de twee frontberen. Het model vervangt pand `NL.IMBAG.Pand.0951100000009657`. De 3D BAG en het AHN geven de dakvlakken en plaatselijke bodemhoogte. [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0951100000009657) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)

## Model

Het zadeldak, de hogere voorgevel, de driezijdige koorsluiting en de steunberen zijn als vlakken en bouwdelen gemodelleerd. Het spitsportaal, de beeldnis en de twee smalle vensters per zijgevel zijn uitgesneden. De twee pinakels staan op de frontberen. De gemetselde voet van de achterste dakruiter sluit aan op de nok. [Kerkgebouwen in Limburg, gevelbeelden](https://www.kerkgebouwen-in-limburg.nl/kerken/kruis-schimmert/mariakapel-kruis-schimmert)

De hoofdnok ligt rond NAP +136,6 m. Het model rust op het plateau rond NAP +132,56 m. Vier gebogen treden lopen naar de straat en vallen deels samen met het reliëf in de kaart. Het profiel van de treden, pinakels, beide raamparen, de beeldnis en de toegang is uit foto's geschat. Het open portaal is als diepe blinde spitsboognis weergegeven voor een gesloten printvolume. Het dakruitertje eindigt rond NAP +137,34 m. De voet is voor de print verbreed. De stenen bekroning van de voorgevel, het hekwerk, het fijne beeldwerk en de losse zijmuren van het plateau zijn weggelaten.

## Controle

Vier renders van het model zijn naast de PDOK-reconstructie en foto’s gelegd. De begroeiing schermt delen van het lage koor af. De schuine koorfoto en de PDOK-luchtfoto geven samen de sluiting en daklijn. De 3D-kaart is met de landmarkoptie aan en uit gecontroleerd. De modelvoet dekt alle 40 BAG-rastercellen. Van de vergeleken AHN-hoogten valt 95% binnen 1 m en 100% binnen 2 m. [Controlekaart](http://127.0.0.1:3000/kaart/rd/184981.68/324101.14/1:380/1x1/0.33)

De proefexport op 1:1000 van 100 × 100 mm bevat de hele kapel tussen X 47,71 en 52,49 mm en Y 47,70 en 53,66 mm. De top van de dakruiter bereikt Z 8,92 mm inclusief terrein en kaartvoet. De 3MF bevat geen steunonderdeel voor de kapel. Het losse STL-bestand op 1:1000 is één gesloten volume van 5,97 × 4,90 × 5,80 mm inclusief treden, met 1.436 driehoeken. Bambu Studio maakte 29 lagen met het P1S PLA-profiel, een mondstuk van 0,4 mm en laaghoogte van 0,2 mm. De slicer gaf geen waarschuwingen en gebruikte geen steun. Het STL-bestand op 1:100 is voor een losse afdruk.

```sh
node scripts/generate-mariakapel-schimmert.mjs
```
