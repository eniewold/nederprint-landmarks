# Hervormde kerk (Broek op Langedijk)

De Hervormde kerk aan Dorpsstraat 72 is rijksmonument 23923 en is nog in gebruik bij de plaatselijke Hervormde Gemeente. Het laatgotische koor is vijftiende-eeuws en het schip dateert uit het eerste kwart van de zestiende eeuw. De westgevel en de houten geveltoren zijn omstreeks 1860 vernieuwd. De kerk is in 1996 gerestaureerd en gemoderniseerd. Het model omvat kerk en kleine aanbouw. Losse bebouwing, kerkhof en hek vallen erbuiten.

## Bronnen en maten

- [Rijksmonument 23923](https://monumentenregister.cultureelerfgoed.nl/monumenten/23923), [geschiedenis van de Hervormde Gemeente](https://www.hervormdbol.nl/historie), [huidig gebruik van de kerk](https://www.hervormdbol.nl/) en [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0041.php).
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0416100000201868). Kerk-BAG `0416100000201868` meet 392,25 m² en omvat de geveltoren. RD-oorsprong (115830, 521271), lokale X-as −3,42° vanaf RD-oost en portaal aan de negatieve X-zijde.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) (AHN5 DSM en DTM op 0,5 m) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). DTM-monsters langs kerkvoet en paden liggen rond +0,07 tot +0,44 m NAP. De modeldatum is +0,19 m NAP, offset 0 m en GLB-voet op lokaal −0,50 m.
- De hoofdschipnok komt rond +15,06 m NAP uit, de lagere en smallere koornok rond +14,06 m. DSM-cellen boven de houten toren geven +22 tot +23,22 m NAP en bij het smalle eindpunt één cel van +26,96 m. De kap komt naar foto en puntprofiel op circa +26,35 m NAP. Het dunne kruis en kleine kapdetails zijn weggelaten.
- [Schuine foto's van westfront, zuidgevel en koor](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Broek_op_Langedijk)) en [Open Monumentendag](https://www.openmonumentendag.nl/monument/nh-kerk-65/). Venster- en portaalnissen, de kloklijst, galmgaten, gelede steunberen en het onderste profiel van de spits zijn uit foto of BAG-contour geschat. De kleine noordoostelijke aanbouw volgt de luchtfoto en het bijbehorende AHN-vlak. Roeden en fijne sierlijsten zijn op deze schaal weggelaten.

## Model en print

- De node `building:kerk` omvat het dak van het schip, het iets lagere driezijdig gesloten koor, de houten geveltoren, steunberen en kleine aanbouw. Hoofddaken volgen de gemeten dakvlakken.
- `hervormde-kerk-broek-op-langedijk-1-1000.stl` is ongeveer 36,43 × 14,45 × 26,66 mm met een vlakke bodem. Manifold meldt één gesloten lichaam met genus 0 en 2.162 driehoeken. De geometrische controle geeft geen neerwaartse vlakken steiler dan 45° boven de bodem.
- Reproduceer vanuit de repo met `node scripts/generate-hervormde-kerk-broek-op-langedijk.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.67747/4.80805/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
