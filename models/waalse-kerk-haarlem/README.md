# Waalse Kerk, Haarlem

Voormalige Begijnhofkapel aan Begijnhof 28–30, rijksmonument 18975. De parochie dateert het koor van de kapel op 1388 en de toren op 1398. De monumentenbeschrijving plaatst het huidige hoge koor rond 1500 en noemt het eenbeukige schip sterk verbouwd. Sinds 1586 is het gebouw in gebruik als Waalse kerk. De restauratie is in 2019 afgerond. Het BAG-pand `0392100000036697` omvat het lage schip met kosterswoning, de westtoren, het hoge koor, de voormalige sacristie aan de noordkant en de zuidelijke zijruimten.

## Bronnen en maten

- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/18975), [Waalse Kerk Haarlem](https://waalsekerkhaarlem.nl/de-begijnhofkapel/) en [restauratiebedrijf Burgy](https://www.burgy.nl/project/waalse-kerk) voor de geschiedenis, de huidige werking en de toestand na de restauratie. [Schuine foto's](https://commons.wikimedia.org/wiki/Category:Waalse_Kerk,_Haarlem) tonen de toren, het lager geworden schip, de steunberen, de consistorie met schoorsteen en de veelhoekige koorsluiting.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de omtrek van ongeveer 491 m², losstaande buren en ligging van de nevenruimten. [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000036697) levert de kapvlakken en hellingen van het schip, het koor en de lagere kappen.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) op 0,5 m voor het hoogteprofiel. De gebruikte grondreferentie ligt op +1,45 m NAP. De nok van het schip ligt rond +15,1 m NAP, de nok van het hoge koor rond +21,9 m NAP. Het hoogste DSM-punt bij de slanke spits ligt op +26,67 m NAP. De gemodelleerde spitspunt ligt op +27,03 m NAP.

Het model bestaat uit gesloten volumes met doorlopende dakvlakken. Het bevat de bakstenen toren met dubbele galmnissen en ingesnoerde spits, het lage schip, de hoge koorkap, de veelhoekige koorsluiting, de consistorie en de uitgebouwde entrees. De top van de spits, de precieze geleding van de toren, de steunberen, raam- en galmnissen, schoorstenen en portalen zijn op foto's geschat. Fijn metaalwerk en venstermaaswerk zijn vereenvoudigd voor schaal 1:1000.

## Uitvoer en controle

Genereer de bestanden met `node scripts/generate-waalse-kerk-haarlem.mjs`. Het GLB heeft één gesloten node `building:kerk` van 3220 driehoeken. Het model meet 40,43 × 22,01 m en reikt van −0,50 tot +25,58 m ten opzichte van het maaiveld. Het losse STL op 1:1000 meet 40,43 × 22,01 × 26,08 mm, met de onderzijde op 0 mm. De geometrie bestaat uit één samenhangende component, heeft genus 0 en heeft geen neerwaartse vlakken steiler dan 45° ten opzichte van verticaal. De vier schuine aanzichten zijn vergeleken met de PDOK-reconstructie en met gevel-, restauratie- en archieffoto’s.

[Controlekaart](http://localhost:3000/kaart/52.38254/4.63915/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.38254/4.63915/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
