# Nederlandse Gereformeerde Kerk (Loosdrecht)

De Afscheidingskerk aan de Oud-Loosdrechtsedijk 124 is in 1836 in gebruik genomen. De eerste kerkzaal kwam uit een verbouwde boerderij van hofstede Oranjelust. Rond 1868 is de zaal naar achteren verlengd. De gemeente Wijdemeren registreert het gebouw als gemeentelijk monument LOO-027. De Nederlandse Gereformeerde Kerk gebruikt het gebouw nog. [Kerkgemeente](https://ngkloosdrecht.nl/onze-gemeente/voorstellen/4-het-kerkgebouw) · [Monumentenlijst gemeente Wijdemeren](https://www.wijdemeren.nl/nl/monumenten/Documenten/Lijst-van-monumenten.pdf#page=6) · [Kerkverband](https://ngk.nl/kerken/ngk-loosdrecht-en-omstreken)

## Metingen en modelopbouw

- Eén BAG-pand van 298,04 m² omvat de rechthoekige kerkzaal, de lage consistorie en verbinding aan de achterzijde en het aangrenzende woonvolume. Het model vervangt `NL.IMBAG.Pand.1696100000003862`. Het vrijstaande verenigingsgebouw Ons Eigen Honk ligt circa 1,50 m van dit pand en blijft zichtbaar als BAG-pand `1696100000006570`. [BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1696100000003862) · [Kerken in Zicht](https://www.pkn-gereformeerdekerkloosdrecht.nl/inhoud/kerken_in_zicht_2013.pdf#page=5)
- De oorsprong in RD is [134730, 468838]. De lokale x-as loopt vanaf de voorgevel naar de achterbouw onder 62,75° ten opzichte van RD-oost. De 22 gekozen AHN-DTM-monsters lopen van NAP −0,07 tot +0,10 m. Hun mediaan rond NAP 0,00 m is het nulpunt. De basis op lokaal −0,92 m sluit aan op het aflopende terrein langs de tuinzijde van het woonvolume. De nok van de kerk ligt op NAP +8,21 m. De hoogste relevante AHN-DSM-retour van de achterbouw is NAP +8,40 m, bij de schoorsteen. [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- De kap van de kerk en het haakse zadeldak van het woonvolume zijn uit onafhankelijke schuine dakvlakken opgebouwd. Het straatfront heeft twee rondbogen, een middenportaal met fronton, hoekpilasters en een oculus. Pilasters verdelen beide langszijden in vijf traveeën. De rechterzijde heeft vooraan twee blinde traveeën en links zit een zijingang. [Kerken in Zicht](https://www.pkn-gereformeerdekerkloosdrecht.nl/inhoud/kerken_in_zicht_2013.pdf#page=5) · [Schuine bronfoto](https://commons.wikimedia.org/wiki/File:Oud_Loosdrecht_-_Ned_Gereformeerde_Kerk.JPG)

## Schattingen en print

De breedtes en dieptes van de pilasters, ronde nissen en portaalprofielen zijn geschat uit de foto’s. De afgeschuinde dakranden en raamdieptes vereenvoudigen het reliëf voor 1:1000. De kleine achtergevelopeningen en de schoorsteendikte zijn schattingen. De raamroeden, lamp, muurankers en imitatievoegen vallen onder het schaalminimum. [Straatfront en kap](https://ngkloosdrecht.nl/onze-gemeente/voorstellen/4-het-kerkgebouw) · [Schuine bronfoto](https://commons.wikimedia.org/wiki/File:Oud_Loosdrecht_-_Ned_Gereformeerde_Kerk.JPG)

De generator levert één gesloten volume op met 1.096 driehoeken. De STL meet 27,9 × 19,3 × 9,3 mm op 1:1000. De controle op steile ondersnijdingen slaagt. Vier schuine aanzichten zijn vergeleken met de PDOK-reconstructie en bronfoto’s.

```sh
node scripts/generate-nederlandse-gereformeerde-kerk-loosdrecht.mjs
```

[Controlekaart](http://localhost:3000/kaart/52.20727/5.09066/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.20727/5.09066/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
