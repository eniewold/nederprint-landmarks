# Lutherse kerk (Maastricht)

Voormalige Evangelisch-Lutherse kerk (ook Duitse kerk) aan de Hondstraat: een sobere bakstenen zaalkerk uit 1684, gebouwd als schuilkerk zonder toren. De puntgevel ging tot de straatverbreding van 1930 schuil achter een huis aan de Hondstraat; sinds 1966 rijksmonument (27116). BAG, 3D BAG (LoD2.2) en AHN bepalen ligging en hoofdvorm: maaiveld aan de straat circa NAP +49,0 m, goot circa NAP +57,5 m, nok NAP +66,97 m. De tuin aan de west- en zuidkant ligt 0,6 tot 1,4 m hoger dan het voorplein.

## Bestanden

- `lutherse-kerk-maastricht.glb`: één node `building:kerk`, meters, Y omhoog.
- `lutherse-kerk-maastricht.json`: catalogusitem met oorsprong, as, `groundSamplePoints` en `replacesBuildings`.
- `lutherse-kerk-maastricht-1-1000.stl` en `lutherse-kerk-maastricht-1-100.stl`: printbestanden in mm, Z omhoog.

## Oorsprong en oriëntatie

Oorsprong midden in de kerk op maaiveld (RD 176410,38 / 317537,04). +X loopt langs de nok naar de voorgevel aan de Hondstraat (oost), 11,1 graden linksom van RD-oost, gemeten aan de nok in de 3D BAG en het AHN; +Y wijst naar het noorden. De bodem steekt 0,3 m onder maaiveld.

## Onderdelen

- Zaal op de BAG-contour (21,7 x 14,4 m, noordmuur licht scheef) met zadeldak: twee dakvlakken met helling 52,8 graden en nok op 17,97 m, uit het AHN gefit (RMSE 0,07 m).
- Voorgevel: hardstenen plint, stoep en ingang met omlijsting, twee rondboogvensters, kroonlijst op goothoogte met schuine kraag, middenrisaliet in de topgevel, rond venster en ovale galmopening in de top.
- Zijgevels: vijf segmentboogvensters als nissen aan de tuinzijde (zuid), drie aan de noordkant boven de lage aanbouwen; verder oost staat het buurpand uit 1940 tegen de muur.
- Westgevel: ronde ventilatieopening in de top en een tuinpaviljoen (halve achthoek met leien schilddak en plat topje, tuindeur en twee schuine vensters) tegen de zuidelijke helft.

## Geschat en weggelaten

- Geschat uit foto's: maten en hoogtes van ingang, vensters, oculi, kroonlijst en risaliet; aantal en plaats van de vensters in de zijgevels (Wikipedia noemt vijf per zijde, de zuidgevel is alleen tussen de bomen door te zien); vorm en hoogte van het paviljoen (AHN meet de top op circa 5,3 m boven de straat).
- Weggelaten (kleiner dan 0,9 m of een hekwerk): de gevelstenen ANNO 1684, het hardstenen blokwerk boven de ingang, muurankers, hoekblokken, de windveren, het muurtje met smeedijzeren hek voor het voorplein.

## Controle

- Eén gesloten solid (genus 0); printbaar op 1:1000 zonder steun (volumetoename door de overhangopvulling onder 3 %).
- Export op 1:1000: het PDOK-pand 0935100000019831 verdwijnt; de voet ligt mediaan 0,87 m in het PDOK-maaiveld (min 0,35, max 2,35), hoger dan gewoonlijk omdat de tuin aan de west- en zuidkant tot 1,4 m boven het voorplein ligt.
- [Controle op de kaart](http://localhost:3000/kaart/50.84727/5.69119/200/1x1/0).

## Bronnen

- [Wikipedia: Lutherse kerk (Maastricht)](https://nl.wikipedia.org/wiki/Lutherse_kerk_(Maastricht))
- [Rijksmonumentenregister 27116](https://monumentenregister.cultureelerfgoed.nl/monumenten/27116)
- [Wikimedia Commons: Lutherse Kerk (Maastricht)](https://commons.wikimedia.org/wiki/Category:Lutherse_Kerk_(Maastricht)) (foto's alleen bekeken, niet opgenomen)
- [3D BAG pand 0935100000019831](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000019831)
- PDOK BAG-WFS, AHN-WCS (dsm_05m, dtm_05m) en luchtfoto.
