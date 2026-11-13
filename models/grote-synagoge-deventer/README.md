# Grote Synagoge (Deventer)

Zaalsynagoge aan de Golstraat, in 1892 ontworpen door stadsarchitect J.A. Mulock Houwer: neorenaissance met Moorse details, rijksmonument 510759. Het model is één gesloten solid (genus 0) uit benoemde bouwdelen, steunvrij printbaar op 1:1000.

## Bestanden

- `grote-synagoge-deventer.glb`: node `building:synagoge`, meters, Y omhoog.
- `grote-synagoge-deventer.json`: catalogusitem.
- `grote-synagoge-deventer-1-100.stl` en `grote-synagoge-deventer-1-1000.stl`: binaire STL in mm, Z omhoog.
- Generator: `scripts/generate-grote-synagoge-deventer.mjs`.

## Oorsprong en oriëntatie

Oorsprong RD 207886,0 474149,9 (hart van de zaal op maaiveld), `xAxis` [0,99875, -0,05007]: de lokale x loopt langs de nok naar het oosten (-2,87 graden, gemeten op de BAG-gevels en de 3D BAG-dakvlakken), de voorgevel ligt op het westen aan de Golstraat. Maaiveld NAP +9,24 m (3D BAG), onderkant 0,3 m onder maaiveld.

## Onderdelen

- Zaal met zadeldak: nok NAP +23,80 m (14,56 m), helling 0,753 (37 graden), goten op 9,1 m (3D BAG LoD2.2 en AHN).
- Middenrisaliet (0,72 m voor de gevel, 8,76 m breed) met halfronde geveltop (aanzet 10,2 m, straal 3,85 m), roosvenster, drielicht onder hoefijzerbogen als nissen, en een tuitstuk met drie panelen, schouders en de ronde tafels van de wet tot 16,9 m.
- Portaal voor de ingang met uitkragende kroonlijst (afgeschuind) en deurnis.
- Twee hoekpartijen (eerste travee van de zijgevels) met borstwering, één kanteel per zijgevel, roosvensters (voorgevel beide kanten, noordgevel) en een klokvormig dak tot 11,4 m dat in het zaaldak overgaat (AHN).
- Zes minaretvormige torentjes: vier op de hoeken van de hoekpartijen (console op 4,6 m, lantaarn, uikoepel tot 10,85 m) en twee hogere aan het risaliet (tot 14,2 m).
- Oostzijde: lager koor met zadeldak (nok 10,75 m), de nis van de aron (5,0 m) en twee platte aanbouwen (5,64 en 4,36 m, BAG-contour en AHN).
- Vier vensternissen in de noordgevel.

## Geschat en weggelaten

Geschat uit frontale en schuine Commons-foto's (circa 70 px/m op de voorgevel): de hoogte van het tuitstuk boven 15,1 m (het AHN ziet alleen het brede onderstuk), de torentjes (te smal voor het AHN), de geveltop, de vensters en het portaal. De torenschachten en uikoepels zijn verbreed tot 0,9 tot 1,0 m en de kantelen grover dan in het echt om op 1:1000 printbaar te blijven. De vensters in de noordgevel zijn naar travee verdeeld.

Weggelaten: speklagen en banden, de knop op de wetstafels en de deelzuiltjes (kleiner dan 0,9 m), de twee vlakke daklichten in het zaaldak, het gietijzeren hek en de stoep, en de zuidgevel achter de hoekpartij, die tegen de buren ligt en niet te zien is.

## Controle

`node scripts/generate-grote-synagoge-deventer.mjs` geeft één component met genus 0. In de webshop zijn de catalogus- en printtest groen (de opvulling op 45 graden voegt minder dan 3 % volume toe), en een 1:1000-export van de uitsnede verbergt het PDOK-pand (84 PDOK-gebouwen met het model, 85 zonder).

## Bronnen

- [Rijksmonumentenregister 510759](https://monumentenregister.cultureelerfgoed.nl/monumenten/510759)
- [Wikipedia: Grote Synagoge van Deventer](https://nl.wikipedia.org/wiki/Grote_Synagoge_van_Deventer)
- [Wikimedia Commons: Synagogue, Deventer](https://commons.wikimedia.org/wiki/Category:Synagogue,_Deventer) (alleen als referentie, geen foto's in de repo)
- PDOK BAG-WFS (pand 0150100000000597), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0150100000000597) en AHN-WCS (dsm_05m, dtm_05m)
