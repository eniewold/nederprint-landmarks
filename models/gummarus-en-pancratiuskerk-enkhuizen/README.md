# Gummarus en Pancratiuskerk, Enkhuizen

Neogotische zaalkerk uit 1908 aan Breedstraat 84, nog in gebruik bij de oud-katholieke parochie. De kerkzaal, het lagere priesterkoor, de tussenbouw met nevenruimten en de aangebouwde pastorie op nummer 82 vormen samen BAG-pand `0388100000208779`. De rijksregistratie 15011 betreft interieurstukken waaronder de communiebank en het orgel.

## Bronnen en maten

- [Oud-Katholiek Enkhuizen](https://enkhuizen.oudkatholiek.nl/wie-zijn-wij/historie/de-geschiedenis-van-de-oud-katholieke-parochie-te-enkhuizen/) beschrijft de gevel met twee hoektorentjes en drie grote ramen, de pastorie en het uitgebouwde priesterkoor. De [parochie](https://enkhuizen.oudkatholiek.nl/wie-zijn-wij/parochie/) bevestigt het huidige gebruik. [RCE](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/15011) documenteert de rijksregistratie.
- Gevelbeelden van [Open Monumentendag](https://www.openmonumentendag.nl/monument/oud-katholieke-kerk-7/), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Breedstraat_82-84,_Enkhuizen.jpg) en [Rodi](https://www.rodi.nl/enkhuizen/uit/424550/kerst-vieren-in-vernieuwde-oudkatholieke-kerk) tonen de achtkante hoektorentjes, de drie spitsboogvensters en het portaal. De gevelindeling, dakkapel en schoorstenen van de pastorie komen uit [de foto van Breedstraat 82](https://commons.wikimedia.org/wiki/File:Breedstraat_82,_Enkhuizen.jpg) en de [schuine RCE-opname](https://commons.wikimedia.org/wiki/File:Overzicht_gevels_-_Enkhuizen_-_20070614_-_RCE.jpg).
- De [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) geven de omtrek en oriëntatie. [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0388100000208779) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) op 0,5 m resolutie geven de kapvlakken en hoogtes. De nok van de zaal ligt rond +14,2 m NAP, die van het lagere koor rond +12,9 m NAP. De hoogste rasterpunten van de hoektorentjes zijn +15,20 en +14,87 m NAP. De punt van de hoogste spits is geschat op +15,76 m NAP. Het gebruikte maaiveld aan de straatkant ligt op +2,73 m NAP.

Het model bestaat uit gesloten volumes met doorlopende dakvlakken. De maten van de spitsen, de bakstenen nissen, het portaal, de bekroning van de topgevel en de details van de pastorie zijn geschat uit de foto's. De verborgen aansluitingen achter de kerk zijn vereenvoudigd op basis van BAG, AHN en luchtfoto. De stenen bekroning van de gevel is als compacte knop uitgevoerd en fijne roeden en spitsornamenten zijn vereenvoudigd voor de printschaal.

## Uitvoer en controle

Genereer de bestanden met `node scripts/generate-gummarus-en-pancratiuskerk-enkhuizen.mjs`. Het GLB heeft één gesloten node `building:kerk` van 2658 driehoeken. Het model meet 20,93 × 16,69 m en reikt van −0,50 tot +13,03 m ten opzichte van het maaiveld. Het losse STL op 1:1000 meet 20,93 × 16,69 × 13,53 mm met de onderzijde op 0 mm. De geometrie bestaat uit één samenhangende component, heeft genus 0 en heeft geen neerwaartse vlakken steiler dan 45° ten opzichte van verticaal. De vier schuine aanzichten zijn vergeleken met de PDOK-reconstructie, de bronfoto's van de straatgevel en de luchtfoto van de achterbouw.

[Controlekaart](http://localhost:3000/kaart/52.70297/5.29442/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/rd/148729/523951/1:1000/1x1/0?size=100) toont het model op het juiste BAG-pand. De preview van 100 × 100 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen. De standaardexport met v3 heeft geen steungroepen. De alternatieve exportstand toont een restvlak van circa 0,18 mm.
