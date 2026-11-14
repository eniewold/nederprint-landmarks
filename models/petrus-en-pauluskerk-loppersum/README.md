# Petrus en Pauluskerk (Loppersum)

Bakstenen kruiskerk op de wierde van Loppersum (rijksmonument 26265), gebouwd van de 13de tot de 16de eeuw: schip met een smalle zuidbeuk (1520-1530), zuiddwarsarm (13de eeuw) en zuidkapel (1480-1493) met topgevels, noorddwarsarm en Mariakapel onder één langsdak, laatgotisch koor (1480-1493) en een massieve zadeldaktoren uit de tweede helft van de 14de eeuw.

## Bestanden

- `petrus-en-pauluskerk-loppersum.glb`: model in meters, Y omhoog, één node `building:kerk`.
- `petrus-en-pauluskerk-loppersum.json`: catalogusitem.
- `petrus-en-pauluskerk-loppersum-1-1000.stl` en `petrus-en-pauluskerk-loppersum-1-100.stl`: printbestanden in mm, Z omhoog.
- Generator: `scripts/generate-petrus-en-pauluskerk-loppersum.mjs`.

## Oorsprong en oriëntatie

Oorsprong RD 245650,39 / 594808,04, midden tussen de langsgevels van het schip ter hoogte van de westgevel van de dwarsarmen, op NAP +2,6 m (maaiveld langs de langsgevels). +X loopt langs de nok naar het oosten, 11,3 graden ten noorden van oost (nok van schip en toren in het AHN); de toren ligt op -X. De vlakke voet ligt 0,7 m onder het maaiveld, `groundOffsetMetres` is -0,3 en twaalf `groundSamplePoints` liggen 0,7 m buiten de gevels.

## Onderdelen

- Schip en koor, 11,5 m breed, nok NAP +24,2 m, dakvlakken van 58,5 en 59,5 graden, goten op NAP +14,8 en +14,4 m (AHN-vlakfit en 3D BAG).
- Koorsluiting in vijf vlakken van een tienhoek, met schilden naar één top, spitsboogvensters en steunberen met een versnijding.
- Zuidbeuk onder een lessenaarsdak dat het schipdak voortzet (goot NAP +10,5 m), met ingang, drie vensters en steunberen.
- Zuiddwarsarm (nok NAP +18,8 m) met rondboogingang, vensters en drie blinde nissen in de topgevel; zuidkapel (nok NAP +18,7 m) met twee grote spitsboogvensters en drie nissen in de topgevel.
- Noorddwarsarm en Mariakapel onder één langsdak (nok NAP +17,3 m) met een schild aan de westkant en een driezijdige sluiting, vensters en steunberen.
- Toren van 9,8 bij 11,6 m, zadeldak van 62 graden met de nok op NAP +41,5 m, topgevels naar west en oost met een hoge spitsboognis, galmgaten met uurwerk, ingang en vensters in de westgevel en een dakkapel op het zuidelijke dakvlak.

## Geschat en weggelaten

Plaats, breedte en hoogte van vensters, deuren en nissen en de hoogte van de steunberen zijn geschat uit foto's; de dakkapel is geschat. De nok van de noordvleugel volgt het DSM (NAP +17,3 m), niet het snijpunt van de gefitte dakvlakken. Weggelaten: de spaarvelden en rondboogfriezen in de gevels, de waterlijsten en de lijst rond de toren, de windvanen en kruisen (kleiner dan 0,9 m of te dun om te printen).

## Controle

Eén gesloten solid (genus 0) zonder steun printbaar op 1:1000; de printtest met overhangsteun van 45 graden blijft onder 3 % extra volume. In een export op 1:1000 van een uitsnede rond de kerk verdwijnt het PDOK-pand en staat de voet op het maaiveld (mediaan 0,69 m ingezonken, inclusief de groundOffset).

## Bronnen

- [Wikipedia](https://nl.wikipedia.org/wiki/Petrus_en_Pauluskerk_(Loppersum)), [OpenStreetMap](https://www.openstreetmap.org/way/50985624).
- PDOK BAG (pand 0024100000145981), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0024100000145981) en AHN (dsm_05m, dtm_05m).
- Foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Petrus-_en_Pauluskerk,_Loppersum) (RCE en eigen opnames).
- [Controle op de kaart](http://localhost:3000/kaart/53.33201/6.74793/200/1x1/0).
