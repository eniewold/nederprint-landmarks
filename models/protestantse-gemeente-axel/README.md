# Protestantse Gemeente (Axel)

De kerk aan de Koestraat 2 bestaat uit een oudere tussenbouw, een kruiskerk uit 1923, een consistorie en een gemetselde ingangstoren uit 1865 met drie verspringende geledingen. In het model zijn het zij- en hoofdvolume onder kruisende zadeldaken, de smalle koperen spits, de torengeveltjes, de hoekpinakels en de steunberen afzonderlijk opgebouwd.

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 51.652, 365.092 |
| Lokale x-as | 80,15° tegen de klok in vanaf RD-oost |
| Vervangen BAG-pand | `NL.IMBAG.Pand.0715100000002537` |
| Maaiveldreferentie | +4,78 m NAP, mediaan rond de kerk uit AHN5 DTM |
| Hoofdnok | +20,50 m NAP |
| Torenspits | +36,28 m NAP, naast AHN5-piek van +36,61 m |
| Begrenzing lokaal | x −22,79 tot +24,00 m, y −10,83 tot +12,38 m, z −0,72 tot +31,50 m |
| Print op 1:1000 | 46,79 × 23,21 × 32,22 mm |

## Bronnen en aannames

- Het BAG-pand en de dakvlakken van 3DBAG zijn gebruikt voor de oriëntatie en dakhellingen. Het hoofd- en dwarsdak kruisen elkaar rond +20,50 m NAP. [PDOK 3D Basisvoorziening](https://www.pdok.nl/introductie/-/article/3d-basisvoorziening), [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0715100000002537)
- Het dakprofiel en de top van de toren zijn getoetst aan AHN5 DSM. De gemeten hoogte van de smalle spits wisselt per rastercel. De modeltop is afgeleid uit de concentratie van AHN5-punten bij de spits en uit het zichtbare profiel op de foto's. [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- De straatfoto en schuine opnamen tonen de drie torengeledingen, het grote venster boven het portaal, hoekpinakels, galmgaten en vier geveltjes onder de spits. De vorm, dikte en diepte van deze kleine delen zijn op foto geschat en afgestemd op 1:1000. De dunne bekroning is weggelaten. [Kerkenvisie Terneuzen, p. 99](https://www.terneuzen.nl/app/uploads/2026/02/2024-10-30-Kerkenvisie-Terneuzen.pdf#page=99), [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Axel)), [Kerkdienstgemist](https://kerkdienstgemist.nl/stations/2454-Protestantse-Gemeente-Axel)
- De lage aanbouw aan het oudere schip, de kleine steunberen, de blinde gevelvelden en de achtergevelvensters zijn vereenvoudigd. Voor de achterste consistorie geven de PDOK-reconstructie en de orthofoto het schilddak en de aansluiting op de kruiskerk weer. [PDOK luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-rgb-open-data)

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie beoordeeld. De dakvorm, de torengeledingen en het silhouet van de spits zijn daarnaast vergeleken met de schuine straat- en detailfoto's. Voor de achterzijde is de orthofoto aanvullend gebruikt. Het model dekt 99,8% van het BAG-vlak met een overlapscore (IoU) van 99,3%. Bij 2.467 AHN5-dakcellen is de gemiddelde absolute hoogteafwijking 0,26 m en ligt 97,6% binnen 1 m.

De geëxporteerde binaire STL bevat één gesloten printdeel met 2.210 driehoeken, zonder open of meervoudig gedeelde randen, ontaarde driehoeken of neerwaartse vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 8,106 cm³. [Controlekaart](http://localhost:3000/kaart/51.26572/3.90638/200/1x1/0)

Opnieuw genereren met `node scripts/generate-protestantse-gemeente-axel.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
