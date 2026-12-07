# Maranatha (Westkapelle)

De Vrije Evangelische Gemeente Maranatha werd in 1973 opgericht. De leden kochten later een woonhuis met schuur aan de Koestraat en voltooiden de verbouwing tot kerkgebouw in 1977. Het gemeentelijke kerkenpaspoort vermeldt 1910 als bouwjaar en noemt de schuur als waarschijnlijke oorsprong van de huidige kerkzaal. Het model omvat de zaal, de lange platte vleugel en het korte portaal aan het binnenterrein. [Kerkenvisie Veere, p. 51](https://cuatro.sim-cdn.nl/veere/uploads/kerkenvisie_veere.pdf?cb=9C7sDhW_#page=51)

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 19.680, 395.222 |
| Lokale x-as | 92,12° tegen de klok in vanaf RD-oost |
| Vervangen BAG-pand | `NL.IMBAG.Pand.0717100000006929` |
| Maaiveldreferentie | +1,46 m NAP, mediaan rond de kerk uit AHN5 DTM |
| Daknok | +8,47 m NAP. Hoogste AHN5-celwaarde +8,54 m |
| Begrenzing lokaal | x −6,17 tot +6,87 m, y −11,43 tot +10,33 m, z −0,72 tot +7,01 m |
| Print op 1:1000 | 13,04 × 21,76 × 7,73 mm |

## Bronnen en aannames

- De BAG bepaalt de contour. De 3DBAG-dakvlakken en beide AHN-rasterjaargangen geven de ongelijke dakhellingen, de nok en de aansluiting van de lagere delen. De daknok volgt het ingemeten dakvolume. [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0717100000006929), [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- De drie hoge vensters langs de Koestraat, de kleine ramen in de kopgevel en de deuren en vensters rond het binnenterrein zijn geschat vanaf foto’s. De dakrand en de gevelreliëfs zijn vereenvoudigd voor de afdruk. Fijne raamroeden, pannentextuur, ventilatiepijpjes en straat- of erfafscheidingen blijven op printschaal achterwege. [Reliwiki](https://www.reliwiki.nl/index.php/Westkapelle,_Koestraat_27_-_Maranatha), [Encyclopedie van Zeeland](https://encyclopedievanzeeland.nl/Vrije_Evangelische_Gemeenten)

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie, de schuine straatfoto’s en het beeld van het binnenterrein beoordeeld. Het model dekt 99,7% van de BAG-contour met een overlapscore (IoU) van 99,6%. De gemiddelde absolute hoogteafwijking is 0,12 m over 512 AHN5-dakcellen. Alle 512 cellen liggen binnen 1 m.

De geëxporteerde binaire STL vormt één aangesloten printdeel van 358 driehoeken met gesloten randen. Er zijn geen ontaarde driehoeken of vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 0,850 cm³. [Controlekaart](http://localhost:3000/kaart/51.52969/3.43695/200/1x1/0)

Opnieuw genereren met `node scripts/generate-maranatha-westkapelle.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
