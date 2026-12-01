# Sint-Michaëlkerk (Wanssum)

Naoorlogse kerk aan Pastoorstraat 6 in Wanssum, gemeente Venray. Het huidige gebouw van J. Coumans werd in 1950–1951 gebouwd. De toren kreeg zijn open klokkenlantaarn en nieuwe spits na 1956. De gemeentelijke adviescommissie noemt de kerk een gemeentelijk monument. Het gebouw wordt sinds 2026 ingericht als MFC ’t Kruuspunt.

## Geometrie, ligging en bronnen

- RD-oorsprong `[202772, 394403]`. De lokale +X-as volgt de nok van de westelijke roosgevel naar de oostelijke apsis op +21,10° vanaf RD-oost.
- Slug `sint-michaelkerk-wanssum`. Het kerkvolume en het aangrenzende elektriciteitshuisje staan als twee gesloten onderdelen in de GLB en vervangen uitsluitend `NL.IMBAG.Pand.0984100001094409` en `NL.IMBAG.Pand.0984100001094389`. Het dak van het elektriciteitshuisje ligt op +18,72 m NAP. De ruwe PDOK-mesh bevat daar vlakke kerndelen én een piek tot ca. +26,51 m NAP aan de zijde van de kerk.
- Terreinhoogte uit AHN-DTM +15,3060 m NAP. Negen ankers zijn gecontroleerd. De laagste app-terreinwaarde is +59,6082 m ellipsoïdaal. De bodem ligt 0,55 m onder het plaatsingspeil.
- De pseudo-basiliek heeft een geknikt zadeldak met drie dakkapellen, een afgeronde apsis met schildvlakken, een noordelijke doopkapel en entree, een zuidelijk ingangsportaal met zijbogen en een lage sacristie. Het roosvenster, de rondboognissen, de getrapte beren en de gemeten dakopstand bij de sacristie zijn aan foto en/of AHN gekoppeld. De nok ligt rond +36,35 m NAP.
- De leiennaald op de zeszijdige opengewerkte lantaarn reikt tot geschat +42,78 m NAP. De dunne metalen bekroning is weggelaten. De hoogste AHN-return van +45,25 m NAP ligt op de as en kan van dat metaal afkomstig zijn. De brede kraag, steile versmalling en dragende tussenstijlen zijn aan de scherpe torenfoto getoetst.
- De nieuwe deuropening onder het roosvenster is al zichtbaar op de bouwfoto van Raedts uit 2026. Het model beeldt de twee deuren en het aangekondigde bovenlicht schematisch in. De precieze afwerking van de in uitvoering zijnde verbouwing was nog niet te verifiëren. De huidige BAG, luchtfoto en bouwfoto’s bevestigen de bestaande hoofdvorm. Een in een eerder initiatief genoemde kleine aanbouw kon in die bronnen niet als gerealiseerd bouwvolume worden vastgesteld.
- Het model laat fijn glas-in-loodmaaswerk, metselwerkvoegen, hekjes, dakpironnen en metalen kruisen weg. De zichtbare kleine stenen gevelbekroning is verdikt. Dakkapellen en het hoge dakdetail zijn afgewerkt op de zichtbare hoofdvorm voor de printschaal.

## Bron- en printcontrole

Samen beslaan beide BAG-panden 915,548 m². De modelprojectie dekt 99,983% daarvan, de ruwe app-PDOK 99,259%. Ongeveer 3,35 m² valt buiten de BAG, voornamelijk bij de zichtbare dakranden, beren en geveldetails. De dichtstbijzijnde andere BAG-buur ligt 14,56 m verder, zonder overlap.

Op 3.633 gedeelde AHN-DSM-cellen valt het maatmodel voor 90,56% binnen 1 m en 94,85% binnen 2 m. App-PDOK haalt respectievelijk 92,43% en 94,47%. Op de 1.001 binnenste hoofddakcellen vallen beide binnen 1 m, met een gemiddelde absolute fout van 0,092 m voor het maatmodel en 0,132 m voor app-PDOK. Op de 17 geselecteerde leiennaaldcellen valt het maatmodel 11/17 binnen 1 m en 16/17 binnen 2 m, tegenover 7/17 en 14/17 voor app-PDOK. De enkele hogere terugkaatsing op vermoedelijk metaal blijft buiten die selectie.

| Bestand | Afmeting of functie |
| --- | --- |
| `sint-michaelkerk-wanssum.glb` | 3.004 driehoeken, twee gesloten bouwdelen in meters |
| `sint-michaelkerk-wanssum.json` | Plaatsing, terreinankers en de twee volledige BAG-vervangingen |
| `sint-michaelkerk-wanssum-1-1000.stl` | 46,230 × 29,275 × 28,024 mm |
| `sint-michaelkerk-wanssum-1-100.stl` | 462,300 × 292,750 × 280,240 mm |

Beide STL’s omvatten één verbonden printvorm met 3.008 driehoeken. Elk GLB-bouwdeel en beide STL’s hebben nul neerwaartse facetten steiler dan 45° boven de bodem. V2 en V3 berekenden op beide schalen 0 mm³ steun bij 45° en 5 mm bruglimiet, inclusief de kaartrotatie. De STL op 1:100 is groter dan het bouwvolume van een standaard Bambu P1S. Een tweede generatie vanuit het script reproduceerde de SHA-256 van alle vier de bestanden.

## Bronnen

- [Kerkgebouwen in Limburg, documentatie en gevelbeelden](https://www.kerkgebouwen-in-limburg.nl/kerken/wanssum/michael)
- [Wikimedia Commons, beelden van schip en portaal](https://commons.wikimedia.org/wiki/Category:Micha%C3%ABlkerk_(Wanssum))
- [Commissie Ruimtelijke Kwaliteit Venray, jaarverslag 2023](https://www.ruimtelijkekwaliteit.nl/wp-content/uploads/2024/12/Jaarverslag-Venray-2023.pdf#page=11)
- [Raedts, bouwfoto’s van ’t Kruuspunt](https://nl.linkedin.com/posts/raedtsbouwbedrijf_raedts-mfcwanssum-wanssum-activity-7510247313139961856-dxdg)
- [MFC Wanssum, toelichting op de bouwstart en de naam](https://www.omroepvenray.nl/nieuws/item/4212-mfc-wanssum-start-met-bouwen-van-nieuw-multifunctioneel-centrum)
- [Kadaster BAG](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0984100001094409), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0984100001094409), [AHN](https://www.ahn.nl/dataroom) en [PDOK-luchtfotodata](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

De 1:1000-proefuitsnede en de 3MF bevatten zowel de hele kerk als het herstelde elektriciteitshuisje zonder steundelen voor het landmark. Bambu Studio maakte 140 lagen tot 28,0 mm zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/202772.23/394402.89/1:380/1x1/0.54)
