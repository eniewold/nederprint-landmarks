# Johanneskerk (Laren)

De Johanneskerk aan Naarderstraat 5 is een eenbeukige laatgotische kerk. De gemeente vierde in 2021 haar vijfhonderdjarig bestaan. De kerk en de aangebouwde westtoren zijn afzonderlijk beschermd als rijksmonumenten 23952 en 23951. Het vroegere koor is verdwenen. Het rechte oostfront, de consistorie uit 1926 en de westtoren bepalen de bestaande bouwvorm.

## Plaats en opbouw

- RD-oorsprong `[143817, 474369]`. Positieve lokale X volgt de kap richting de rechte oostgevel. Positieve Y wijst naar de consistorie. Het referentiemaaiveld ligt circa +5,51 m NAP.
- De GLB bevat een gesloten volume voor het schip met consistorie en een gesloten volume voor de westtoren. Ze vervangen respectievelijk `NL.IMBAG.Pand.0417100000007338` en `NL.IMBAG.Pand.0417100000010243`. De STL voegt de twee aansluitende delen samen.
- Het schip heeft twee doorlopende dakvlakken. Het kleine zadeldak van de consistorie is uit 3D BAG en AHN afgeleid. De bakstenen erfmuur langs de consistorie is uit foto’s afgeleid. De modelcontour sluit aan op de bestaande consistorie die op de luchtfoto zichtbaar is. De BAG-contour bevat ook de vergroting die in maart 2026 is vergund. In de geraadpleegde bronnen is de realisatie van die grotere uitbreiding niet bevestigd.
- De toren heeft drie geledingen met een afgeschuinde klokkenverdieping. AHN meet nabij de top +33,39 m NAP. De spits is vanaf het gemeten punt geëxtrapoleerd tot +33,71 m NAP.

## Schattingen en printschaal

De verspringingen van de torenschacht, de overgangen van de achtzijdige spits, de dubbele galmgaten, de wijzerplaten, spitsboogvensters, steunberen en korte noordmuur zijn vereenvoudigd uit foto’s en opstanden. Het glas en de wijzerplaten zijn ondiepe nissen. De kroonlijsten lopen schuin op. De dunne erfmuur is plaatselijk ongeveer 0,9 m dik gemaakt. IJzerwerk, het fijne raamwerk en de topbekroning vallen onder de schaalgrens.

Op 1:1000 meet de STL circa 26,75 × 13,84 × 28,20 mm. De generator controleert de 3.214 driehoeken van het gezamenlijke printvolume op gesloten geometrie en steunbehoevende vlakken.

Genereer met `node scripts/generate-johanneskerk-laren.mjs`.

## Bronnen

- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG voor de kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0417100000007338) en [toren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0417100000010243) voor de contouren.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de gemeten dakvlakken en plaatsing.
- [Rijksmonument 23951](https://www.monumenten.nl/monument/23951), [rijksmonument 23952](https://www.monumenten.nl/monument/23952), [Historische Kring Laren](https://historischekringlaren.nl/de-johanneskerk-te-laren-1521-2021/) en [Protestantse Gemeente Laren-Eemnes](https://www.pglaren-eemnes.nl/johanneskerk/) voor de bouwgeschiedenis.
- [Gemeentelijke geveltekeningen](https://laren.bestuurlijkeinformatie.nl/Document/View/2e995641-39c8-4ba2-bea8-dfc066ece77d), [vergunning maart 2026](https://zoek.officielebekendmakingen.nl/gmb-2026-156674.html) en [communiqué kerkbestuur april 2026](https://bol-an.nl/communique-bouwcommissie-johanneskerk/) voor de status van de noordzijde.
- [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Johanneskerk,_Laren), [Protestantse Gemeente Laren-Eemnes](https://www.pglaren-eemnes.nl/johanneskerk/) en [Gooi en Vechtstreek](https://gooienvechtstreek.info/laren/johanneskerk.php) voor de gevelbeelden.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.25724/5.22342/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat kerk en toren zonder steungroepen.
