# Huize Rafaël (’s-Gravenhage)

Huize Rafaël aan de Badhuisweg in Scheveningen is het gemeenschapsgebouw van de Duitstalige rooms-katholieke gemeente Sankt Rafael. De parochie geeft Badhuisweg 35A als bezoekadres. De BAG registreert in hetzelfde pand een woon- en een bijeenkomstfunctie en dateert het gebouw op 1902. Het kerkelijke gebruik is gedocumenteerd als kapel en gemeenschapsruimte. De straatgevel heeft de vorm van een herenhuis, met een hoge middenpartij, mansardekap en balkon op de uitbouw. [Sankt Rafael](https://katholischekirche-denhaag.nl/), [Katholisches Auslandssekretariat](https://www.auslandsseelsorge.de/fileadmin/redaktion/microsites/kas/ZeitschriftMiteinander/Miteinander_0214_Web_90dpi.pdf#page=7)

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 79.602, 458.569 |
| Lokale x-as | 46,40° tegen de klok in vanaf RD-oost |
| Vervangen BAG-pand | `NL.IMBAG.Pand.0518100000348254` |
| Maaiveldreferentie | +5,46 m NAP, mediaan rond het huis uit AHN5 DTM |
| Dakopbouw | +17,58 m NAP. Hoogste AHN5-celwaarde +17,60 m |
| Begrenzing lokaal | x −8,26 tot +7,06 m, y −6,01 tot +7,95 m, z −0,72 tot +12,12 m |
| Print op 1:1000 | 15,32 × 13,96 × 12,84 mm |

## Bronnen en aannames

- De BAG-contour, 3DBAG en AHN5 bepalen de plaatsing, de mansardekap, de vooruitspringende gevelonderdelen en de lagere aansluitingen. Het gemeten hoge dakdetail is als een eenvoudige schoorsteenopbouw uitgevoerd. [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000348254), [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- De foto's bepalen de vorm van de twee dakkapellen, de voorste gevelsprongen, de terugliggende bovenpui, de lijsten en de vensterindeling. Detaillering en reliëfdiepten zijn op printschaal benaderd. Tekst, smalle raamroeden, balkonhek en straathek blijven op deze schaal achterwege. [Foto van het huis, Sankt Rafael](https://katholischekirche-denhaag.nl/wp-content/uploads/2020/09/Haus_Rafael-scaled.jpg), [Studie van Alberts en Tieken-Boon van Ostade](https://doi.org/10.1080/01434632.2022.2053691)

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie beoordeeld. De gevel en de dakkapellen zijn vergeleken met schuine straatfoto’s. De luchtfoto en de hoogtebeelden zijn leidend aan de minder zichtbare achterzijde en bij de aanbouwen. Het model dekt 99,9% van de BAG-contour met een overlapscore (IoU) van 99,6%. De gemiddelde absolute hoogteafwijking is 0,36 m over 552 AHN5-dakcellen. 93,3% ligt binnen 1 m. Grotere verschillen liggen bij de dakranden en langs de lage aanbouw naast begroeiing.

De geëxporteerde binaire STL vormt één aangesloten printdeel van 884 driehoeken met gesloten randen. Er zijn geen ontaarde driehoeken of vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 1,708 cm³. [Controlekaart](http://localhost:3000/kaart/52.11021/4.28652/200/1x1/0)

Opnieuw genereren met `node scripts/generate-huize-rafael-s-gravenhage.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
