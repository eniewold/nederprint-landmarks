# Sint Francisca Romanakerk (De Cocksdorp)

De Sint Francisca Romanakerk aan Molenlaan 2 is tussen 1875 en 1877 gebouwd naar ontwerp van IJ. Bijvoets Gzn. en op 7 augustus 1877 in gebruik genomen. De R.K. Parochie Texel houdt er nog vieringen. Na oorlogsschade volgde herstel in 1949–1950. Het gemeentelijke kerkpaspoort vermeldt afzonderlijke rijksbescherming van het historische orgel en de communiebank. Het model omvat kerk en lage aanbouwen. De afzonderlijke pastorie blijft zichtbaar als eigen gebouw op de kaart.

## Bronnen en maten

- [Kerkpaspoorten van de gemeente Texel](https://www.texel.nl/wp-content/uploads/2023/12/Kerkpaspoorten-Gemeente-Texel.pdf#page=13), [R.K. Parochie Texel](https://www.rkparochietexel.nl/de-parochiekerken/) en [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0047.php).
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0448100000003409). Kerkpand `0448100000003409` meet 227,09 m² en omvat de half ingebouwde toren. RD-oorsprong (120360, 574372), lokale X-as −35,62° vanaf RD-oost en portaal aan positieve X.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) (AHN5 DSM en DTM op 0,5 m) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). DTM-monsters langs kerkvoet en paden vallen rond +1,14 tot +1,41 m NAP. De modeldatum is +1,27 m NAP, offset 0 m en GLB-voet op lokaal −0,50 m.
- De hoofdschipnok meet circa +12,39 m NAP. Op het tentdak meet AHN meerdere punten boven +19 m NAP en een hoogste cel van +20,32 m bij lokaal (11,74; −0,51). Het model eindigt op +20,25 m NAP. Het dunne kruis en de kleine bekroning zijn weggelaten.
- [Schuine foto's van westelijke zijgevel, hoofdportaal en toren](https://commons.wikimedia.org/wiki/Category:Francisca_Romanakerk,_De_Cocksdorp) en [locatiebeeld uit juni 2026](https://www.hmdb.org/m.asp?m=305034). Rondboogvensters, klok- en galmnissen, spitsprofiel, kroonlijsten, lisenen en portaal zijn uit foto en meetgegevens geschat. Het halfronde koor en de deels door bomen beschutte lage ruimten volgen vooral BAG, luchtfoto en AHN. Roeden, galmlamellen en fijn metselwerk zijn wegens de printschaal weggelaten.

## Model en print

- De node `building:kerk` omvat het zadeldak, halfrond gesloten koor, half ingebouwde toren met tentdak en de lage aanbouwen. De hoofdkappen volgen de gemeten dakvlakken.
- `sint-francisca-romanakerk-de-cocksdorp-1-1000.stl` is ongeveer 24,86 × 14,14 × 19,48 mm met een vlakke bodem. Manifold meldt één gesloten lichaam met genus 0 en 1.998 driehoeken. De geometrische controle geeft geen neerwaartse vlakken steiler dan 45° boven de bodem.
- Reproduceer vanuit de repo met `node scripts/generate-sint-francisca-romanakerk-de-cocksdorp.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/53.15495/4.86939/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
