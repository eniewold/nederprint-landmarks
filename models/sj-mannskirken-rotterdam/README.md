# Sjømannskirken (Rotterdam)

De Noorse Zeemanskerk aan de Westzeedijk 300–304 is in 1914 gebouwd naar ontwerp van Arnstein Arneberg en Magnus Poulsson. In 1937 verhuisde het gebouw voor de aanleg van de Maastunnel naar de huidige locatie aan Het Park. Kerk, leeszaal en pastorie zijn delen van hetzelfde BAG-pand en behoren tot rijksmonument 513906. Stadsherstel Rotterdam heeft het gebouw in 2026 overgenomen. Stichting Het Noorse Kultuurhuis organiseert er culturele activiteiten. Sjømannskirken organiseert er nog incidenteel diensten. Het model toont de vorm voor de aangekondigde restauratie.

## Bronnen en plaatsing

- [Rijksmonument 513906](https://monumentenregister.cultureelerfgoed.nl/monumenten/513906), [Stadsherstel Rotterdam](https://stadsherstel-rotterdam.nl/monumenten/noorse-kerk/) en [Sjømannskirken](https://www.sjomannskirken.no/nederland/) voor bouwgeschiedenis, monumentstatus en gebruik.
- [BAG-pand 0599100000253875](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0599100000253875), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000253875) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor de contouren, dakvlakken en torenprofielen.
- [RCE- en Wikimedia-gevelbeelden](https://commons.wikimedia.org/wiki/Category:Noorse_Zeemanskerk_(Rotterdam)) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor gevelindeling, lantaarn, lagere kappen en de samenhang van de bouwdelen.
- [Controlekaart](http://localhost:3000/kaart/51.90828/4.46820/200/1x1/0).

Het modelankerpunt ligt op RD (91762, 435931). De lengteas van het ensemble draait 22,17° tegen de klok in vanaf RD-oost en het maaiveld rond het gebouw ligt circa 3,03 m NAP. De nok van de kerk ligt op 16,40 m NAP, die van de pastorie rond 14,42 m NAP, die van de leeszaal op 9,78 m NAP en die van het koor op 10,04 m NAP. De hoogste AHN DSM-cel meet 22,03 m NAP. De bovenkant van het torendak is op 22,54 m NAP geschat aan de hand van de AHN-cellen en schuine foto’s.

## Model en printcontrole

Het kerkvolume, voorportaal, zuidelijke koor, klokkenlantaarn, leeszaal en pastorie zijn als samenhangende bouwdelen uit dakvlakken opgezet. Het torendak, portiek en lagere achteraanbouw zijn vereenvoudigd. De details van vensters, stijlen en lantaarnopeningen zijn op de bronfoto’s gebaseerd en op printschaal als reliëf uitgevoerd. De afzonderlijke toegangspoort, beschildering, houtsnijwerk, fijne roeden en windvaan zijn weggelaten.

De binaire STL meet op 1:1000 circa 34,17 × 22,16 × 20,29 mm. De 2.090 driehoeken vormen één gesloten schaal met twee vlakken per ribbe, zonder exact collineaire driehoeken na float32-export. Geen afhangend vlak vraagt ondersteuning bij een grens van 45°. Vier gerenderde aanzichten zijn gecontroleerd naast de PDOK-reconstructie, de actuele luchtfoto en schuine bronfoto’s.

Genereer de modelbestanden met `node scripts/generate-sj-mannskirken-rotterdam.mjs`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
