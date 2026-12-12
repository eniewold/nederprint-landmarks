# Herengracht 252 (Amsterdam)

## Model en ligging

Deze lijstgevel heeft drie vensterassen, een souterrain, een hoge bel-etage en een stoep die van links naar rechts oploopt. De vensters worden per verdieping lager. Boven het middelste venster zit de wapensteen in de kroonlijst. Het rechter uitsteeksel van de BAG-contour volgt het bordes met de souterraindeur. De opgaande gevel ligt in één vlak, zoals te zien op de panorama’s vanuit de straat.

De lokale oorsprong is de linker gevelhoek in RD (120914,32 m, 487210,39 m). X loopt vrijwel noordwaarts langs de rooilijn. Y loopt westwaarts naar de tuin. De grondpunten liggen voor de stoep. De voet zakt 0,55 m in het terrein.

- De 8,57 m brede voorkap heeft achter de lijst een plat gedeelte, met daarachter twee steile schilden en een smalle platte bovenzijde op circa 17,9 m hoogte.
- Een lage lichtplaats en een hoge gang scheiden voor- en achterhuis. Het achterhuis heeft een dwarskap op circa 18 m. De vensterverdeling aan de tuin en de patio is geschat.
- De achterste 20 m van de contour volgen de lage opbouw onder het tuindek. De uitsparing direct achter het achterhuis is open tot de onderkant volgens de binnenring in de BAG en de BGT. Dat verklaart het ene doorgaande gat in het model.
- Voor 1:1000 zijn de treden gegroepeerd en de kroonlijst en wapensteen tot reliëf vereenvoudigd. Hekwerk en kleine roeden zijn weggelaten. De borstweringen en bovendorpels zijn schuin afgewerkt.

## Genereren en controleren

Draai vanuit de repository `node scripts/generate-herengracht-252-amsterdam.mjs`. Het script schrijft `herengracht-252-amsterdam.json`, `herengracht-252-amsterdam.glb` en `herengracht-252-amsterdam-1-1000.stl`. De invoer is offline en in meters. Andere uitvoermap en schaal zijn instelbaar met `--out` en `--scale`.

De voet overlapt 459,76 van de 460,07 m² van de BAG- en BGT-contour. De stoep steekt op straat uit. Vier schuine GLB-aanzichten zijn gecontroleerd tegen het PDOK-volume en de gevelbeelden. GLB en STL vormen elk één gesloten geheel van 1.054 driehoeken. Alle 1.581 randen komen tweemaal voor. Er zijn geen nulvlakken of overhangen boven 45° uit het lood. Het STL meet op 1:1000 circa 8,6 × 55,4 × 19,9 mm en is succesvol gesliced in Bambu Studio met een laaghoogte van 0,2 mm.

## Bronnen

- BAG en BGT via PDOK, pand 0363100012176863. De catalogus bevat de volledige aanvragen en de beeldlinks.
- [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012176863), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de kapvormen en het hoogteverloop van de tuin.
- Gemeente Amsterdam, open panoramabeelden (CC0) voor de [kroonlijst](https://t1.data.amsterdam.nl/panorama/2023/02/27/TMX7316010203-002984/pano_0013_000081/equirectangular/panorama_4000.jpg), de [gevel](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01657/equirectangular/panorama_4000.jpg) en de [stoep](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01659/equirectangular/panorama_4000.jpg).
