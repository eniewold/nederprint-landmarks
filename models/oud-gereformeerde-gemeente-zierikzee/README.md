# Oud Gereformeerde Gemeente (Zierikzee)

De Oud Gereformeerde Gemeente gebruikt de zaalkerk aan Sint Domusstraat 13. Reliwiki dateert het huidige kerkgebouw op 1981 en vermeldt dat de vorige kerk in 1980 werd afgebroken. De Encyclopedie van Zeeland beschrijft de ingreep van 1981 als een vergroting. Het BAG-jaar 1800 is opgenomen als registratiegegeven. Het model toont de huidige bakstenen straatgevel met vijf bovenvensters, het pannengedekte schilddak en de houten dakruiter.

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 53.473, 407.715 |
| Lokale x-as | 120,00° met de klok mee vanaf RD-oost |
| Vervangen BAG-pand | `NL.IMBAG.Pand.1676100000430836` |
| Maaiveldreferentie | +2,08 m NAP, mediaan rond de kerk uit AHN5 DTM |
| Daknok | +12,62 m NAP |
| Top tentdak van de dakruiter | +15,67 m NAP |
| Begrenzing lokaal | x −12,72 tot +12,18 m, y −4,96 tot +6,20 m, z −0,72 tot +13,59 m |
| Print op 1:1000 | 24,90 × 11,16 × 14,31 mm |

## Bronnen en aannames

- De adresregistratie van het kerkverband noemt Sint Domusstraat 13. Reliwiki beschrijft de herbouw. De Encyclopedie van Zeeland noemt de vergroting in hetzelfde jaar. [Kerkverband](https://oudgereformeerdegemeenteninnederland.nl/system/files/zierikzee-1-1750759010.pdf), [Reliwiki](https://www.reliwiki.nl/index.php/Zierikzee,_Sint_Domusstraat_13_-_Oud_Gereformeerde_Gemeente_in_Nederland), [Encyclopedie van Zeeland](https://www.encyclopedievanzeeland.nl/Zierikzee)
- De BAG en 3DBAG zijn gebruikt voor de contour en de vier gemeten dakvlakken. Voor de dakruiter zijn de schuine foto’s en het AHN gebruikt. Het vierkante tentdak is tot +15,67 m NAP gemodelleerd. Een hogere AHN5-retour tot +18,32 m NAP valt bij de vanaf de straat zichtbare antenne naast de dakruiter. [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1676100000430836), [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- De maten en diepten van de deur, vensters, stoep en kroonlijst zijn vanaf foto's geschat. Het open deel van de dakruiter is weergegeven met verdiepte galmvelden rond een dragende kern. Fijne raamroeden, balustrade, topornament en antenne blijven op printschaal achterwege. [Straatfoto’s op Reliwiki](https://www.reliwiki.nl/index.php/Zierikzee,_Sint_Domusstraat_13_-_Oud_Gereformeerde_Gemeente_in_Nederland)

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie beoordeeld. De dakruiter en straatgevel zijn vergeleken met schuine foto’s. Voor de achterzijde zijn de gemeten dakvlakken en luchtfoto leidend. Het model dekt 100,0% van de BAG-contour met een overlapscore (IoU) van 98,6%. De gemiddelde absolute hoogteafwijking is 0,20 m over 936 AHN5-dakcellen. 99,5% ligt binnen 1 m. De grootste afwijkingen liggen bij de antenne.

De geëxporteerde binaire STL vormt één aangesloten printdeel van 490 driehoeken met gesloten randen. Er zijn geen ontaarde driehoeken of vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 2,194 cm³. [Controlekaart](http://localhost:3000/kaart/51.64907/3.92018/200/1x1/0)

Opnieuw genereren met `node scripts/generate-oud-gereformeerde-gemeente-zierikzee.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
