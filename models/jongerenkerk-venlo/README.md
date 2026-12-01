# Jongerenkerk Venlo

De franciscaanse minderbroeders begonnen in 1617 aan deze kerk in Venlo. Zij werd in 1620 gewijd. Het westportaal, de westelijke vensters en het trappenhuis kregen hun huidige opzet bij de restauratie van 1938–1943. In 1950 werd de oorlogsschade hersteld. Sinds 1965 gebruikt de Jongerenkerk het gebouw. Het is rijksmonument 37166.

## Positie en model

Het model vervangt BAG-pand `0983100000005689`, inclusief het noordwestelijke trappenhuis en de noordelijke sacristie met ronde kapel. Het nulpunt ligt op RD `(209638, 375879)`. De lokale +X-as wijst onder −35,42° vanaf RD-oost naar het driezijdige koor. Het laagste gekozen terreinpunt ligt op NAP +17,9905 m. De modelvoet loopt 0,46 m onder dit peil door, zodat de kerk op het terrein aansluit.

Het eenbeukige schip en de koorschilden volgen de gemeten dakvlakken. De zuidgevel heeft acht spitsboogvensters, steunberen en lage biechtstoeldaken. De noordwand bevat het trappenhuis, de sacristie met schildkap en de ronde kapel. Het westelijke dubbele ingangsportaal met hardstenen siernis en buitentrap, de dakruiter en de zeven dakkapellen zijn als eigen bouwdelen gekoppeld. De blinde middelste koorwand draagt een laag kruisreliëf.

## Schattingen en vereenvoudiging

BAG bepaalt de voet en de aanbouwen. De doorgangen, vensters, siernis, buitentrap, dakkapellen en de ronding boven de kleine noordkapel volgen foto's en plaatselijke AHN-metingen. De dakruiter heeft boven zijn voet weinig AHN-punten. De leien naald eindigt daarom op de fotometrisch geschatte hoogte NAP +50,46 m. De lantaarnopeningen zijn verdiepte nissen. De laatste 1,6 m van de naald houdt een afdrukbaar uiteinde van circa 0,90 mm op 1:1000. Dunne kruisen op het dak, glasroeden, metselwerkdetail, gevelletters en het interieur zijn weggelaten.

## Bestanden en controle

De GLB bevat één gesloten volume met 5.858 driehoeken. Het model meet lokaal 44,056 × 20,168 × 32,930 mm op 1:1000 en 440,558 × 201,680 × 329,295 mm op 1:100. Beide STL's slagen voor de strikte 45°-toets. De exporttoetsen V2 en V3 vinden op beide schalen geen steundelen.

- `jongerenkerk-venlo.glb` en `jongerenkerk-venlo.json` voor de kaart.
- `jongerenkerk-venlo-1-1000.stl` en `jongerenkerk-venlo-1-100.stl` voor de printcontrole.
- Generator `scripts/generate-jongerenkerk-venlo.mjs`.

Controleer op de kaart de dubbele westingang, de reeks lage biechtstoeldaken langs de zuidgevel en de smalle dakruiter boven het schip. [Controlekaart](http://localhost:3000/kaart/51.36945/6.17183/200/1x1/0)

## Bronnen

- Bouwgeschiedenis en huidige gebouwonderdelen. [Rijksmonumentenregister 37166](https://monumentenregister.cultureelerfgoed.nl/monumenten/37166), [Jongerenkerk Venlo](https://www.jkvenlo.nl/Minderbroederskerk.html)
- Gevelfoto’s van het westportaal, de zuidelijke vensterreeks, het koor en de noordelijke kapel. [Erfgoed Venlo](https://erfgoedvenlo.nl/minderbroederskerk/), [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Minderbroederskerk,_Venlo), [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/venlo/minderbroederskerk)
- Oorlogskruis aan de koorzijde. [Nationaal Comité 4 en 5 mei](https://www.4en5mei.nl/oorlogsmonumenten/zoeken/2279/venlo-monument-bij-de-minderbroederskerk)
- Voetafdruk, gemeten dakvlakken, terreinhoogtes en de recente luchtfoto. [BAG](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0983100000005689), [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0), [PDOK Actueel Ortho HR](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

De Bambu P1S-slicer verwerkt het 1:1000-model met een 0,4mm-nozzle, 0,20mm-laaghoogte en steun uit in 165 lagen zonder waarschuwingen. [Controlekaart](http://127.0.0.1:3000/kaart/rd/209637.55/375878.74/1:380/1x1/0.62)

De proefexport op 1:1000 bevat het hele landmark en een 3MF zonder steundelen voor dit model.
