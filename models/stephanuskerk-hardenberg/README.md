# Stephanuskerk in Hardenberg

De Stephanuskerk aan Voorstraat 36 is een neoclassicistische zaalkerk, gebouwd in 1847–1848 naar ontwerp van Baarslag uit Dalfsen. De ingebouwde westtoren werd in 1890 verhoogd en kreeg de huidige spits naar ontwerp van Jan Vis. Kerk en toren zijn afzonderlijk beschermd als rijksmonument 20013 en 20014. BAG registreert ze samen in pand `0160100001404099` met een grondvlak van 522,38 m². [Rijksdienst voor het Cultureel Erfgoed](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/20013), [Geheugen van Hardenberg](https://historischeprojecten.nl/geheugenvanhardenberg/archieven/oude-huisplaatsen/huisplaatsen-te-hardenberg-stad-en-ressort/de-stephanuskerk-voorstraat-36/), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0160100001404099).

De RD-oorsprong is [238335, 510463]. De lokale x-as staat onder 10,14° ten opzichte van RD-oost en loopt van de ingebouwde westtoren naar de rechte oostgevel. Het mediane maaiveld langs de buitengevels ligt op 11,40 m NAP. De nok van het geknikte schilddak ligt op 26,95 m NAP en de bovenste torenlijst op ongeveer 32,42 m NAP. De hoogste terugkeer op de kerktoren meet in AHN6 42,02 m NAP en in AHN4 42,79 m NAP. De leien spits eindigt in het model op 42,39 m NAP (30,99 m boven het lokale maaiveld). [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De zijgevel aan de Voorstraat telt zeven traveeën, waaronder de drie onder het driehoekige fronton. De terugliggende voormalige ingang aan deze straat is als ondiep geveldetail opgenomen. De toren behoudt het boogfries, de rondbooggalmgaten en de wijzerplaten. De dakvlakken boven de beide langsgevels sluiten aan op de westelijke en oostelijke dakschilden. De lage achterbouw is als twee gestaffelde bouwdelen met platte daken opgenomen. Vier schuine modelaanzichten zijn vergeleken met de PDOK-gebouwgeometrie uit de kaart, PDOK-luchtfoto’s en schuine historische en recente afbeeldingen. De PDOK-gebouwgeometrie toont alleen de voet van de eigenlijke spits. [Westtoren en fronton, RCE 20351004](https://commons.wikimedia.org/wiki/File:Overzicht_noordwestgevel_met_kerktoren_-_Hardenberg_-_20351004_-_RCE.jpg), [Kerkgeschiedenis en beelden](https://www.pknhardenbergheemse.nl/uploads/klant229/files/Historie/Gebouwen/0a%20Stephanuskerk.pdf), [Toren boven de bebouwing](https://www.detoren.net/nieuws/hardenberg/78070/openkerk-samenzang-in-de-stephanuskerk).

De exacte overgang aan de voet van de spits, het eindpunt van het leien dak, de diepte van de galmgaten en gevelnissen en een deel van de raamindeling van de achterbouw zijn geschat. Verguld metaalwerk op de spits, vensterroeden en galmlamellen vervallen op deze schaal.

De STL op 1:1000 meet 31,4 × 21,6 × 31,7 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume zonder tunnels vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-stephanuskerk-hardenberg.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.57538/6.61658/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
