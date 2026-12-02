# Bakenesserkerk, Haarlem

Rijksmonument 19811 aan de Vrouwestraat 12. De hoofdbeuk en bakstenen torenromp dateren uit het einde van de vijftiende eeuw. De zandstenen bekroning is vroeg-zestiende-eeuws en de vernieuwde noordbeuk zeventiende-eeuws. De voormalige kerk huisvest Bureau Archeologie van de gemeente Haarlem. De torenrestauratie werd in 2025 afgerond. Het model omvat de kerk, toren en aanbouwen binnen BAG-pand `0392100000065738`.

## Bronnen en maten

- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/19811), [Stadsherstel](https://stadsherstel.nl/nieuws/ontdek-de-stadsherstelmonumenten-in-haarlem/) en [gemeente Haarlem](https://haarlem.nl/bakenessertoren-wint-lieven-de-key-penning) voor bouwgeschiedenis, hergebruik en restauratie. De [foto na de torenrestauratie](https://www.rodi.nl/haarlem/nieuws/442129/restauratie-bakenessertoren-afgerond) en foto's van [ipv Delft](https://ipvdelft.nl/portfolio-item/aanlichting-bakenessertoren-haarlem/) tonen de loden ribkroon, zandstenen lantaarn, vierkante galerij en bakstenen romp. De [foto’s op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Bakenesserkerk) tonen de gemetselde steunberen, koorsluiting, vensters en portalen vanuit verschillende hoeken.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) geven de omtrek van ongeveer 786 m², de oriëntatie en de ligging van de aanbouwen. [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000065738) levert dakvlakhellingen en referentiematen voor de omliggende volumes.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) op 0,5 m resolutie voor maaiveld en hoogteprofielen. De gebruikte grondreferentie ligt op +1,29 m NAP. De zuidbeuk heeft een nok rond +18,1 m NAP, de noordbeuk rond +15,4 m NAP. De bovenkant van het bakstenen torendeel is circa +26,5 m NAP en het hoogste bruikbare DSM-punt bij de open kroon ligt op +44,52 m NAP. De gemodelleerde open ribkroon sluit rond +44,88 m NAP. De vereenvoudigde topstaaf reikt tot +46,13 m NAP.

Het model bestaat uit gesloten bouwdelen met doorlopende dakvlakken. Het omvat beide beuken, de veelhoekige koorsluiting met steunberen, de torenromp met dubbele galmnissen, de zandstenen galerij en lantaarn, de pinakels en de open loden kroon. De uit bronfoto’s geschatte delen zijn de exacte ribvorm, de torengeledingen, pinakels en kleine overgangen, de nissen en de portalen. De ribben zijn 0,9 m dik gemaakt voor schaal 1:1000. Balustrades en stenen maaswerk zijn als nissen en reliëf uitgevoerd. De topstaaf is vereenvoudigd.

## Uitvoer en controle

Genereer de bestanden met `node scripts/generate-bakenesserkerk-haarlem.mjs`. Het GLB heeft één gesloten node `building:kerk` van 6712 driehoeken. Het model meet 42,93 × 25,21 m en reikt van −0,50 tot +44,84 m ten opzichte van het maaiveld. Het losse STL op 1:1000 meet 42,93 × 25,21 × 45,34 mm met de onderzijde op 0 mm. De geometrie bestaat uit één samenhangende component met genus 7 door de open ribkroon en heeft geen neerwaartse vlakken steiler dan 45° ten opzichte van verticaal. De vier schuine aanzichten zijn vergeleken met de PDOK-reconstructie en met bronfoto’s van kerk en toren.

[Controlekaart](http://localhost:3000/kaart/52.38159/4.64175/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.38159/4.64175/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen. De standaardexport met v3 heeft geen steungroepen. De alternatieve exportstand toont één extra restvlak.
