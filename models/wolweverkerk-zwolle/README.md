# Wolweverkerk (Zwolle)

De Wolweverkerk aan de Wolweverstraat 9 is de Zwolse doopsgezinde schuilkerk en rijksmonument 41893. Op deze plek kwamen doopsgezinden vanaf 1638 samen. De huidige neoclassicistische straatgevel ontstond bij de uitbreiding in het midden van de 19e eeuw. Voor de mansardekap van de zaal maakte B. Reinders in 1868 een ontwerp. Het lessenaardak achter de voorgevel dateert van de restauratie in 1975.

## Inmeting en modelopbouw

- RD-oorsprong `[203119, 502889]`. De lokale x-as draait −37,80° vanaf RD-oost en volgt de nok van de kerkzaal.
- Het model vervangt het BAG-pand `0193100000019348` met een oppervlakte van 335,87 m². De modeldoorsnede bij de basis bedekt 335,46 m² daarvan. De aangrenzende panden hebben geen overlap met die doorsnede.
- Het maaiveld rond het pand heeft een mediaan van 2,43 m NAP in de AHN6-DTM. De hoogste terugkaatsing op de nok ligt op 16,047 m NAP. De modelnok ligt op 16,04 m NAP, lokaal 13,61 m boven maaiveld. Hogere DSM-cellen aan de oostelijke pandnaad volgen hier de aangrenzende bebouwing.
- Het model volgt het BAG-grondvlak en onderscheidt drie doorlopende bouwdelen. De afgewolfde mansardekap van de kerkzaal komt uit zes gemeten dakvlakken. Tegen de zaal staan de straatvleugel met lessenaardak en de verdiepingloze achterbouw met plat dak. De hogere middenpartij, kroonlijst, twee hoofddeuren en rondboogvensters volgen de actuele gevelbeelden en restauratietekening.
- De uitkraging van de kroonlijst, de exacte breedtes en dieptes van de deuropeningen en vensternissen en een deel van de aansluitingen tussen de bouwdelen zijn geschat. Raamroedes, los straatmeubilair en de gevellantaarns zijn weggelaten vanwege hun geringe doorsnede.

## Controle

Vier renders vanuit NO, ZO, ZW en NW zijn vergeleken met de PDOK-reconstructie zoals geladen door de webshop en met schuine foto's van de straatgevel, achtergevel en voorbouwkap. De reconstructie bevestigt de mansardekap en de twee lagere bouwdelen. De beelden van de straat en het binnenhof tonen de gevelindeling.

Het model bestaat uit één gesloten lichaam met genus 0 en 884 driehoeken. De controle op neerwaartse vlakken boven de vlakke basis vond geen vlakken waarvoor steun nodig is. Op 1:1000 meet de STL circa 21,5 × 18,4 × 14,3 mm.

```powershell
node scripts/generate-wolweverkerk-zwolle.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.51156/6.09602/200/1x1/0)

## Bronnen

- Rijksmonumentenregister, typering van de gevel. [Rijksmonument 41893](https://monumentenregister.cultureelerfgoed.nl/monumenten/41893)
- Gemeente Zwolle, bouwgeschiedenis en functie. [Doopsgezinde kerk](https://www.zwolle.nl/erfgoed/doopsgezinde-kerk)
- Bouwhistorische opname voor gemeente Zwolle, foto's van voorgevel, achtergevel en lessenaardak, de restauratietekening en gegevens over de kap. [Introductie](https://www.tijdbeeld.com/project/doopsgezinde-kerk/introductie), [tijdlijn](https://www.tijdbeeld.com/project/doopsgezinde-kerk/tijdlijn), [waardering](https://www.tijdbeeld.com/project/doopsgezinde-kerk/waardering)
- Schuine straatbeelden waaronder RCE 20229905. [Beeldcollectie Doopsgezinde Kerk Zwolle](https://commons.wikimedia.org/wiki/Category:Doopsgezinde_Kerk_(Zwolle))
- Inmeting. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000019348), [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
