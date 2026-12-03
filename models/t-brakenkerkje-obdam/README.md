# ’t Brakenkerkje, Obdam

Het Brakenkerkje aan de Dorpsstraat is in 1880–1881 als hervormde zaalkerk gebouwd. Na restauratie kreeg het een culturele functie. De aansluitende koffie- en repetitieruimte aan de achterzijde dateert van omstreeks 2010. Het model omvat de zaalkerk met gemetselde topgevels, het entreeportaal, de rondboogvensters, de houten kloktoren met vier geveltoppen en een slanke spits, en de achterbouw met zijn lagere kap en platte dak.

## Plaatsing en maatvoering

- RD-oorsprong (122060, 520480), met de lokale X-as naar de achterbouw onder 142,784° tegen de klok in vanaf RD-oost.
- Het model vervangt het kerkgebouw inclusief achterbouw onder BAG-ID `1598100000021478`. De contour en de aansluitingen van de volumes volgen de BAG en de luchtfoto.
- Het AHN-raster van 0,5 m geeft een nok van circa NAP +12,1 m en een torenmaximum van NAP +21,29 m. Het kerkenpaspoort vermeldt NAP +10,34 m voor het dak en +20,81 m voor de toren. Voor de nok zijn de doorsneden uit het AHN en de aansluitende LoD2.2-vlakken gebruikt. De gemodelleerde spitshoogte is NAP +20,80 m, op basis van het paspoort en de foto's van het leien dak onder de metalen bekroning.
- De lokale hoogte nul ligt op NAP −1,53 m, nabij de ingang en de omliggende verharding. De voet steekt 0,29 m onder dat niveau om op het omringende terrein aan te sluiten.

## Beeldcontrole en schattingen

De modelrenders zijn van vier kanten vergeleken met de PDOK-reconstructie. De gevelbeelden uit het kerkenpaspoort, van het Westfries Genootschap en van de restauratieschilder tonen de entree met een kleine topgevel, de vensterverdeling en de vier torengeveltjes met uurwerken. De luchtfoto en het AHN bevestigen het verschil tussen de hoge hoofdkap, het lagere zadeldak en het platte bouwdeel achter het schip.

De exacte dak- en geledingsovergangen van de kloktoren, de afmetingen van de deurpartij, galm- en uurwerknissen en de venster- en rondboognissen zijn geschat. De metalen bekroning, de houten lamellen, het fijne raammaaswerk, hekwerk en zonnepanelen zijn weggelaten.

De STL op 1:1000 meet 30,1 × 11,1 × 22,6 mm. Het is één gesloten lichaam van 1.516 driehoeken. De geometrische controle rapporteert geen te steile neerwaartse vlakken buiten de vlakke voet.

## Bronnen

- [Kerkenvisie Koggenland, kerkenpaspoort en gevelbeeld](https://cuatro.sim-cdn.nl/koggenland/uploads/kerkenvisie_koggenland.pdf#page=54)
- [Westfries Genootschap, bouwgeschiedenis en gevelbeeld](https://westfriesgenootschap.nl/leegwater-dirk-1818-1912)
- [Schilderwerken De Boer, restauratiefoto’s van de toren](https://schilderwerkendeboer.nl/project/braken-kerk-obdam)
- [BAG- en dakvlakken via 3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1598100000021478)
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Genereren

```sh
node scripts/generate-t-brakenkerkje-obdam.mjs
```

## Kaart en export

De preview van 200 × 200 mm op 1:1000 bevat het hele model. De 3MF-standaardexport bevat nul steungroepen.
