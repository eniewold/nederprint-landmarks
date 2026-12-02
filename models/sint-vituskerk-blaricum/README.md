# Sint-Vituskerk (Blaricum)

De rooms-katholieke Sint-Vituskerk aan de Kerklaan is in 1870–1871 naar ontwerp van P.J.H. Cuypers gebouwd. In 1936–1937 is het schip onder C.A. Hardeman verbreed. De toren, het koor en de buitenmuren van het dwarsschip bleven behouden. De kerk is nog in gebruik door de Vitusparochie. De pastorie en de verbindingsbouw aan de zuidwestkant staan in dezelfde BAG-contour en horen bij het model. De losse bebouwing en het kerkhof vallen erbuiten.

## Bronnen en maten

- [Geschiedenis van de Vitusparochie](https://vitusblaricum.nl/onze-kerk/historie-2/kerkgebouw/), [Open Monumentendag](https://www.openmonumentendag.nl/monument/vituskerk-blaricum/) en [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0037.php).
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0376100000000656). BAG-pand `0376100000000656` meet circa 1.453,43 m². RD-oorsprong (145769, 475828), lokale X-as 2,56° vanaf RD-oost en portaal aan de negatieve X-zijde.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) (AHN5 DSM en DTM op 0,5 m) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). DTM-monsters langs kerk en pastorie liggen rond +3,30 tot +4,05 m NAP. De modeldatum is +3,74 m NAP, offset 0 m en GLB-voet op lokaal −0,75 m.
- De hoofdschipnok meet circa +22,98 m NAP, de koornok +18,85 m en de grote pastorienok circa +17,03 m. DSM-cellen bij de naald halen +49,08 tot +52,4 m NAP. De leien spits is geschat op +51,50 m NAP, met de metalen bekroning boven die maat weggelaten. De vier hoekspitsen zijn op circa +38,83 m gezet na vergelijking met foto's en verspreide DSM-punten.
- [Schuine foto's van de kerk, toren en koor](https://www.tgooi.info/blaricum/vituskerk.php), [recente en historische gevelbeelden](https://commons.wikimedia.org/wiki/Category:Sint-Vituskerk_(Blaricum)) en [Open Monumentendag 2026](https://www.openmonumentendag.nl/monument/vituskerk-blaricum/). Portaal, klok- en galmnissen, spitsboogvensters, de frontalen, hoekspitsen en vensters in de pastorie zijn uit de foto's geschat. Afgeschermde lage overgangen bij transept en pastorie zijn vereenvoudigd met de luchtfoto en hoogtevlakken als basis. Roeden, balustrades, kleine ornamenten en het dunne kruis zijn weggelaten.

## Model en print

- De node `building:kerk` omvat het schip, transept, koor, westtoren met naald en hoekspitsen, en de verbonden pastorie. De volumes zijn opgebouwd uit dakvlakken, gevels, torenschachten en puntkappen.
- `sint-vituskerk-blaricum-1-1000.stl` is ongeveer 55,93 × 55,16 × 48,51 mm met een vlakke bodem. Manifold meldt één gesloten lichaam met genus 0 en 3.998 driehoeken. De geometrische controle geeft geen neerwaartse vlakken steiler dan 45° boven de bodem.
- Reproduceer vanuit de repo met `node scripts/generate-sint-vituskerk-blaricum.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.27036/5.25196/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
