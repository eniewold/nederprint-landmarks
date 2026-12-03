# Oostzijderkerk (Zaandam)

Zuiddijk 1, Zaandam. Dit model vervangt het BAG-pand `0479100000000653`, inclusief de ingebouwde noordtoren. Het rijksmonumentenregister (nr. 40087) dateert de huidige tweebeukige kerk in hoofdzaak in 1685 en de noordtoren in 1850. De BAG vermeldt 1893.

## Opbouw en plaatsing

- De noord- en zuidbeuk hebben elk een kap. De zakgoot ertussen, de vijfzijdige oostsluiting en de zuidwestelijke aanbouw zijn opgebouwd uit de gemeten dakvlakken. De nokken liggen rond NAP +17,5 m.
- De vierkante noordtoren heeft gekoppelde galmgaten, een kroonlijst met hoekspitsen en een zeszijdige bekroning met wijzerplaten en driehoekige frontalen. De naald eindigt op NAP +46,80 m. AHN5 meet boven de naald twee punten tot NAP +47,73 m in de buurt van het kruis en de windvaan.
- De geometrie staat op RD `[116868.08, 494836.81]`. De lokale x-as volgt de nokken, circa 29,5° noordwaarts vanaf RD-oost. Het gekozen AHN-referentiemaaiveld ligt op NAP +1,24 m, waar het terrein naar de hogere westelijke dijk oploopt. De vlakke voet reikt 0,88 m onder de nulhoogte.
- De steunberen lopen naar onderen uit. De vensters en deuren zijn blinde reliëfs. De raamdieptes, details van de westelijke gevelbekroningen, het oostelijke portiek, de hoekspitsjes en de precieze overgang naar de zeszijdige bekroning zijn geschat. Het kruis, de windvaan en dunne traceringen zijn weggelaten voor de schaal.

## Bronnen en controle

- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000000653), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [AHN5-puntenwolk](https://viewer.pointclouds.nl/) voor de voetafdruk, dakvlakken, terreinhoogte en hoge torendelen.
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/40087), [Stichting Beheer Oostzijderkerk](https://zaanserfgoed.nl/wp-content/uploads/2024/01/ZE-053-2015.pdf#page=34) en [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0190.php) voor de bouwgeschiedenis en torenvorm.
- Vier schuine modelaanzichten zijn vergeleken met de PDOK-appreconstructie. De [foto's van de RCE en recente foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Oostzijderkerk,_Zaandam) tonen de verschillende gevels, de aanbouw en de bekroning.
- De generator controleert op één gesloten volume zonder gaten of steunbehoevende vlakken boven de vlakke voet. De STL meet circa 48,5 × 31,5 × 46,4 mm op 1:1000.

Opnieuw genereren met `node scripts/generate-oostzijderkerk-zaandam.mjs`.

[Controlekaart](http://localhost:3000/kaart/52.43998/4.82641/200/1x1/0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
