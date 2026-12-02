# Diependaalsekerk (Hilversum)

De Diependaalsekerk aan Diependaalselaan 138 is een ontwerp van Dirk Anthonie van Zanten, in gebruik genomen op 13 april 1925. Het gebouw is een gemeentelijk monument. Het driehoekige straatfront ligt in de zichtas van de Elzenlaan. Sinds 2025 houdt Mystery Church er bijeenkomsten.

## Plaats en opbouw

- RD-oorsprong `[140334, 469313]`. De lokale X-as volgt de dwarsnok richting de oostgevel. Negatieve lokale Y wijst naar de hoofdtoegang en de toren aan de Diependaalselaan.
- Het model vervangt `NL.IMBAG.Pand.0402100001490741`, met de kerkzaal, beide kruisende kappen, de achtergevel en de aangebouwde toren. De vloer dekt 701,69 m² van 701,72 m² van de BAG-contour. De voorste stoep onder het portaal komt daarbij.
- De hoofd- en dwarskap zijn opgebouwd uit vier gemeten doorlopende dakvlakken. De nokken liggen rond +32,53 m NAP. De hoekverspringingen van de flanken blijven onderdeel van de gevel.
- De vierkante torenschacht loopt op tot circa +40,44 m NAP. Rond de smallere klokkengeleding staan opgaande gemetselde ribben. De torenkap is een vierzijdig tentdak, met de hoogste gemeten AHN-waarde rond +51,07 m NAP en een in het model geïnterpoleerde top op +51,27 m NAP. Het referentiemaaiveld ligt circa +15,62 m NAP.

## Schattingen en printschaal

De penanten en plaat van het hoofdportaal, de lange smalle voorvensters, de klokplaten, de verticale torenribben, galmsleuven en raamgroepen zijn vereenvoudigd naar de straatfoto's. De lage nissen aan de flank, de verdeling en diepte van de achterste vensters en de maat van het daklicht zijn bij benadering getekend. De verlichting, het fijne raamwerk, de GSM-antennes en de metalen topbekroning vallen onder de schaalgrens.

De GLB bevat één gesloten gebouwvolume. De STL meet 23,30 × 35,56 × 35,65 mm op 1:1000, met 4.466 driehoeken en zonder vlakken die de generator als steunbehoevend markeert. Openingen liggen verdiept in het bouwvolume. De dekplaat van de entree heeft een afgeschuinde onderkant.

Genereer met `node scripts/generate-diependaalsekerk-hilversum.mjs`.

## Bronnen

- BAG-contouren en dakvlakken via [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001490741).
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Dudok Architectuur Centrum](https://dudokarchitectuurcentrum.nl/andere-werken/diependaalsekerk-1925-d-a-van-zanten/) voor de bouwgeschiedenis en hoofdvorm, [Mystery Church](https://mystery.church/) en [Hilversums Nieuws, 2025](https://www.hilversumsnieuws.nl/religie/religie/353532/diependaalse-kerk-viert-100-jarig-jubileum-met-feestelijke-di) voor het gebruik.
- [Johan Bakker, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Diependaalse_kerk.jpg) (CC BY-SA 4.0) en [Het Gooi, Diependaalsekerk](https://www.tgooi.info/kerken/diependaalsekerk.php) voor de gevel- en torenbeelden.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.21172/5.17263/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
