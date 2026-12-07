# Bethelkerk (Nieuwdorp)

De Bethelkerk aan Coudorp 1 is in 1917–1918 gebouwd naar ontwerp van Herman van der Kloot Meijburg. Sinds 2025 is de kerk onderdeel van de multifunctionele accommodatie ’t Hart. Het model toont de oorspronkelijke zaalkerk, de lage koorpartij met afgeschuinde hoeken, het historische ingangsportiek en de vierkante toren met vernieuwde leien torenhelm. De aangrenzende nieuwbouw en pastorie zijn afzonderlijk geregistreerd in de BAG.

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 40.506, 388.160 |
| Lokale x-as | 2,08° tegen de klok in vanaf RD-oost |
| Vervangen BAG-pand | `NL.IMBAG.Pand.0654100000035936` |
| Maaiveldreferentie | +1,67 m NAP, mediaan rond de kerk uit AHN5 DTM |
| Hoofdnok | circa +16,31 m NAP |
| Torenspits | +30,78 m NAP. Hoogste AHN4-celwaarde +30,76 m |
| Begrenzing lokaal | x −14,10 tot +17,46 m, y −6,33 tot +7,55 m, z −0,72 tot +29,11 m |
| Print op 1:1000 | 31,56 × 13,88 × 29,83 mm |

## Bronnen en aannames

- Het kerkenpaspoort documenteert het bouwjaar en het ontwerp van Van der Kloot Meijburg. De architect en aannemer van de herbestemming tonen de situatie na voltooiing in 2025, waaronder het brede geïntegreerde zonnevlak en het behouden ingangsportiek op twee pijlers. Het zonnevlak is op printschaal als één ondiep dakreliëf uitgevoerd. [Kerkenvisie Borsele, p. 85](https://www.borsele.nl/sites/borsele/files/2023-11/Kerkenvisie%20Borsele.pdf#page=85), [VG Architecten](https://www.vgarchitecten.nl/werk/mfa-nieuwdorp/), [Bouwgroep Schrijver](https://www.bouwgroepschrijver.nl/projecten/mfa-nieuwdorp/)
- BAG en 3DBAG zijn gebruikt voor de oriëntatie, het schip, het koor en de lagere bouwdelen. De recente PDOK-reconstructie bevat grote rechthoekige torenvolumes uit de verbouwingsperiode. Voor de vierkante toren en tentdak zijn daarom AHN4 uit de periode vóór de verbouwing en de actuele schuine foto’s aangehouden. [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0654100000035936), [AHN Viewer](https://www.ahn.nl/ahn-viewer), [Fotoalbum Het Vierhuis](https://www.hetvierhuis.nl/fotoalbum)
- De overgang van de leien torenvoet naar de spits, de diepte van de galm- en uurwerknissen, de vensterindeling en de lage aansluitingen bij het koor zijn benaderd op basis van foto's. De ranke haan, klokwijzers en losse vensterroeden zijn op deze schaal weggelaten. [Hedendaagse en historische foto's in de Kerkenvisie](https://www.borsele.nl/sites/borsele/files/2023-11/Kerkenvisie%20Borsele.pdf#page=85), [Schuine luchtfoto van VG Architecten](https://www.vgarchitecten.nl/werk/mfa-nieuwdorp/)

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie beoordeeld. De toren, zijgevels, het koor en de huidige aansluiting van de kerk zijn ook vergeleken met recente en historische schuine foto's. Het model dekt 99,8% van de BAG-contour met een overlapscore (IoU) van 97,9%. De gemiddelde absolute hoogteafwijking is 0,51 m over 973 geldige AHN4-dakcellen met modeldekking, waarvan 86,9% binnen 1 m ligt. Grotere verschillen liggen vooral aan de dakranden, bij de bomen aan de koorzijde en op de steile dakvlakken van de toren.

De geëxporteerde binaire STL vormt één aaneengesloten printdeel met 2.426 driehoeken zonder open of meervoudig gedeelde randen, ontaarde driehoeken of vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 4,156 cm³. [Controlekaart](http://localhost:3000/kaart/51.47086/3.73929/200/1x1/0)

Opnieuw genereren met `node scripts/generate-bethelkerk-nieuwdorp.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
