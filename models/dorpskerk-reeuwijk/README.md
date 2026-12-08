# Dorpskerk (Reeuwijk)

De hervormde Dorpskerk staat aan Kerkweg 2–4 in Reeuwijk-Dorp. De uit 1871 daterende zaalkerk, ontworpen door A. Koorevaar, is een gemeentelijk monument. De neo­klassieke voorgevel staat naar het kerkplein gericht. Achter de kerk staat een aangebouwde lagere consistorie.

## Bronnen en plaatsing

- [BAG-pand 0595100000007750](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0595100000007750), [3D BAG](https://3dbag.nl/nl/viewer?rdx=107626&rdy=452056) en [AHN](https://www.ahn.nl/) voor grondvlak, assen en hoogtes.
- [Hervormde gemeente Reeuwijk](https://www.hervormdreeuwijk.nl/onze-gemeente/), [bestemmingsplan Reeuwijk-Dorp](https://ftp.bodegraven-reeuwijk.nl/NL.IMRO.1901.ReeuwijkDorp-BP80/t_NL.IMRO.1901.ReeuwijkDorp-BP80.pdf#page=11) en [Archimon](https://archimon.nl/zuidholland/bodegraven.html) voor plaats, monumentstatus en bouwgeschiedenis.
- [Huidige kerk op Kerkdienstgemist](https://kerkdienstgemist.nl/stations/1670-Dorpskerk-Reeuwijk/events/live), [historische gevelbeelden](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Reeuwijk) en [achter- en zijaanzichten](https://bodegraven.jouwweb.nl/overige-kernen-in-de-gemeente-bodegraven-reeuwijk/reeuwijk-dorp) voor de voorgevel, spits en consistorie.
- [Controlekaart](http://localhost:3000/kaart/52.05479/4.69650/200/1x1/0).

Het modelankerpunt ligt op RD (107626, 452056). De lengteas draait 0,95° tegen de klok in vanaf RD-oost en het maaiveld ligt circa −1,61 m NAP. De nok van het schip meet circa 10,87 m NAP en het model bereikt circa 20,07 m NAP aan de spitspunt. De hoogste AHN DSM-cel ligt op 19,82 m NAP. De 3D-reconstructie bereikt 12,80 m boven maaiveld en mist de bovenste spits.

## Model en printcontrole

Het schip, het zadeldak, de voorgevel met ronde oculus, de klokkengeleding, de spits en de lage consistorie zijn als samenhangende bouwdelen opgebouwd. Foto's en AHN zijn gebruikt om de spits, hals en top te benaderen. De pilasters, ronde gevellichten en achterste raamindeling zijn vereenvoudigd. De windvaan en het kruis zijn weggelaten op printschaal.

De binaire STL meet op 1:1000 circa 20,36 × 12,30 × 22,46 mm. De 2.070 driehoeken vormen één gesloten schaal met overal twee vlakken per ribbe en zonder exact collineaire driehoeken na float32-export. Geen afhangend vlak vraagt ondersteuning bij een grens van 45°. Vier gerenderde aanzichten zijn gecontroleerd naast de PDOK-reconstructie en schuine bronfoto's.

Genereer de modelbestanden met `node scripts/generate-dorpskerk-reeuwijk.mjs`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
