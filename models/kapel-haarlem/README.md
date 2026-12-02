# Kapel op begraafplaats Kleverlaan Haarlem

Kanzo nederprint-landmarks#2975. J.D. Zocher jr. ontwierp het houten gebouw in 1831. De Haarlemse aannemer N. Swarte bouwde het in 1832. De vroege neogotische kapel staat op het rooms-katholieke deel van de begraafplaats. In 2002 is ze gerestaureerd.

## Bronnen en maatvoering

- [Rijksmonument 513293](https://monumentenregister.cultureelerfgoed.nl/monumenten/513293) beschrijft de dubbele spitsboogdeur, de blindnis, de twee zijvensters en het overstekende zadeldak.
- [Stichting Dodenakkers met schuin gevelbeeld](https://www.dodenakkers.nl/artikelen-overzicht/begraafplaatsen/begraafplaatsen-in-noord-holland/kleverlaan.html).
- [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000039637), [AHN DTM en DSM](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [actuele PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). Het BAG-pand 0392100000039637 meet 41,08 m². De RD-oorsprong is [104200, 490120], de lokale as draait 108° met +X naar de blinde achtergevel. Dakvlakken lopen van circa +6,4 naar +9,2 m NAP. Hoge DSM-pieken aan de randen vallen onder boomkronen. Referentieterrein rond het pand is +2,11 m NAP.

## Opbouw en print

Een bouwvolume volgt de vier BAG-hoeken. Het aparte zadeldak steunt op een afgeschuinde dakrand. De beide deuren, blinde spitsboog, zijvensters en hoekstijlen zijn als geïntegreerd reliëf uitgevoerd. Dieptes, overstek en stijlen zijn op foto en schaal afgestemd. Roeden en metalen kruisbeeld zijn weggelaten op printschaal.

De GLB bevat één gesloten volume met 320 driehoeken. Het STL meet 9,12 × 5,66 × 7,67 mm op 1:1000, met een vlakke voet. De generator controleert op neerwaartse vlakken steiler dan 45° boven de voet.

- **Herbouwen:** `node scripts/generate-kapel-haarlem.mjs`

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/rd/104200/490120/1:1000/1x1/0?size=200) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
