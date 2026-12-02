# Hervormde Kerk (Assendelft)

De neorenaissance-zaalkerk op de Assendelver kerkterp staat aan Dorpsstraat 364. N. de Wolf en C. van Foreest ontwierpen de huidige kerk na de brand van 1893. De bouw dateert uit 1894 en de kerk ging in 1895 in gebruik. Het gemeentelijk monument is sinds 2025 in beheer van Stichting Cultuurplein 364 voor cultureel en plaatselijk gebruik. Een gemeentelijke publicatie uit 2026 vermeldt dakverduurzaming.

## Bronnen en maten

- [Stichting Cultuurplein 364 met beelden uit het Gemeentearchief Zaanstad](https://www.cultuurplein364.nl/het-verhaal/), [de vroegere Protestantse Gemeente](https://assendelft.protestantsekerk.net/default.aspx?lIntNavId=14419), [Open Monumentendag](https://www.openmonumentendag.nl/monument/cultuurplein-364/) en [gemeentelijke bekendmaking over dakingrepen](https://zoek.officielebekendmakingen.nl/gmb-2026-453582.html).
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000001730). BAG-pand `0479100000001730`, 438,56 m² en inclusief de toren en lage noordelijke aanbouw. RD-oorsprong (110962, 497784) met de lokale X-as 8,59° vanaf RD-oost, richting oostelijke kopgevel.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) (AHN5 DSM en DTM op 0,5 m) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). DTM-monsters langs de kerkvoet lopen van circa +0,69 tot +1,21 m NAP, terwijl straat en entreezijde ongeveer +0,12 tot +0,23 m NAP halen. De modeldatum is +0,90 m NAP met offset 0 m. De funderingsvoet op lokaal −1,0 m sluit aan op het lager gelegen toegangspad.
- De langskap haalt ongeveer +17,45 m NAP. De omlopende kroonlijst ligt op ongeveer +23,6 m. Verspreide bovenste DSM-cellen bereiken +35,67 m en één cel in het midden +37,38 m. De top van de leien spits komt rond +36,15 m uit, geschat met het DSM-puntprofiel en de foto's. De dunne metalen bekroning is weggelaten.
- De nissen, lisenen, klok- en galmopeningen, dakkapellen aan de spits en toegangstrap zijn geschat uit de [Open Monumentendag-foto](https://www.openmonumentendag.nl/monument/cultuurplein-364/), de [foto bij de vroegere Protestantse Gemeente](https://assendelft.protestantsekerk.net/default.aspx?lIntNavId=14419) en [archiefbeelden bij de eigenaar](https://www.cultuurplein364.nl/het-verhaal/). De oostelijke vensters zijn vereenvoudigd op basis van archiefbeeld en gevelindeling. Lichtgekleurde metselwerkbanden en raamroeden zijn op deze schaal weggelaten.

## Model en print

- De `building:kerk`-node omvat de langskap, vijf muurtraveeën, kopgevels, noordelijke aanbouw en kloktoren met geknikte voet van de leien spits.
- `hervormde-kerk-assendelft-1-1000.stl` is ongeveer 29,33 × 17,72 × 36,25 mm met vlakke bodem. Manifold meldt één gesloten lichaam met genus 0 en 2.976 driehoeken. De geometrische controle geeft geen neerwaartse vlakken steiler dan 45° boven de bodem.
- Reproduceer vanuit de repo met `node scripts/generate-hervormde-kerk-assendelft.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.46603/4.73917/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
