# Catharinakerk, Borssele

De Catharinakerk of Kleine Kerk staat aan Plein 66. A. de Muijnck ontwierp de neoclassicistische waterstaatskerk, gebouwd tussen 1846 en 1851. De lantaarn werd na stormschade in 1965 hersteld. De consistorie tegen de achtergevel heeft een eigen BAG-pand.

## Bronnen en maten

- [Kerkenvisie gemeente Borsele, p. 80](https://www.borsele.nl/sites/borsele/files/2023-11/Kerkenvisie%20Borsele.pdf#page=80) voor architect, bouwperiode en de schuine foto van de consistorie. De afbeelding uit het gemeentelijke paspoort toont de huidige situatie aan de achterkant.
- [Hervormde Gemeente De Bron](https://www.hervormd-borssele.nl/) en [Heemkundige Kring De Bevelanden](https://www.hkdebevelanden.nl/) voor recente schuine foto’s waarop het kerkportaal, de venstertraveeën en de lantaarn zichtbaar zijn.
- [3DBAG kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0654100000041935) en [3DBAG consistorie](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0654100000041921). De bijbehorende BAG-grondvlakken meten 239,20 en 84,93 m². De nokken liggen rond +13,89 en +9,60 m NAP.
- [AHN](https://www.ahn.nl/ahn-viewer) geeft een maaiveldmediaan van +2,549 m NAP. De hoogste rasterretour binnen de spits is +23,917 m NAP. De exportvoet zit 0,72 m onder het maaiveld.

## Model en schattingen

De kerkzaal heeft een zadeldak, een uitspringende portaalpartij, vier rondboogvensters per flank, lisenen, een kleine schoorsteen en een houten kloklantaarn met puntige spits. De direct aangebouwde consistorie heeft een aparte schildkap, met aansluitende vensters aan de vanuit de foto zichtbare flank. De geleding van de lantaarn, de spitsaanzet, de afmetingen van de portaalprofilering en het raamreliëf zijn uit foto’s benaderd. De lantaarn is gemodelleerd met blinde galmnissen en een vaste kern. Dan blijft de smalle opbouw op 1:1000 stevig. Windvaan en raamroeden zijn weggelaten.

## Controle

Vier aanzichten vergeleken met de PDOK 3D Basisvoorziening, gemeentelijke foto’s en schuine foto’s van de voorzijde en beide flanken. De gemeten schildkap van de consistorie blijft behouden. De houten lantaarn is in de PDOK-tegel sterk vereenvoudigd en heeft in het model de uit foto’s en AHN afgeleide spits teruggekregen. De binaire STL is op 1:1000 één gesloten printdeel met 958 driehoeken, 1.437 exact tweevoudige randen en geen gedegenereerde driehoeken of steunvlakken boven de voet. De afmetingen zijn 11,74 × 32,81 × 22,09 mm.

Herbouwen vanuit de modellenrepo met `node scripts/generate-catharinakerk-borssele.mjs`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
