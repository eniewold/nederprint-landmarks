# Singelkerk (Amsterdam)

De doopsgezinde schuilkerk Het Lam ligt tussen Herengracht 431 en Singel 452. De gemeente gebruikt de kerkzaal sinds 1639. De huidige kap en gevel aan het plein van de Herengracht dateren van de negentiende-eeuwse verbouwing door Martinus Gerardus Tétar van Elven (1839–1841). Het model volgt het huidige BAG-pand van de kerkzaal tot aan de Singel, inclusief de smalle verbindingsgang, het dienstgedeelte en de door lagere daken begrensde binnenruimte. Het voorplein, het hek, de stoeppalen en de afzonderlijke grachtenpanden ernaast vallen buiten het model.

## Bronnen en maten

- [Rijksmonument 5402 (RCE)](https://monumentenregister.cultureelerfgoed.nl/monumenten/5402), [geschiedenis van de Verenigde Doopsgezinde Gemeente Amsterdam](https://www.doopsgezindamsterdam.nl/historie/singelkerk-4/) en [huidig gebruik van de Singelkerk](https://www.doopsgezindamsterdam.nl/locaties/).
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171741), BAG-pand `0363100012171741`, circa 791,3 m². RD-oorsprong (121020, 486744) en lokale X-as 40,25° vanaf RD-oost naar het Singel.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) (AHN5 DSM en DTM op 0,5 m) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). DTM-monsters langs plein, binnenruimte en kade liggen rond +1,04 tot +1,40 m NAP. De modeldatum is +1,25 m NAP met ontwerpvoet op −0,50 m, de kaart gebruikt omliggende grondmonsters en een offset van 0 m. De gemeten dakvlakken kruisen bij lokaal (4,97; −1,75) op circa +18,25 m NAP. Het 3DBAG-nokkenmerk is +18,10 m NAP. Het losse hoge punt boven de smalle gang is niet op de luchtfoto als onderdeel van die gang herkenbaar.
- [Schuine buitenfoto's van Herengracht en binnenzijde (Amsterdam Monumentenstad)](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=10337), [foto’s uit 2025 (Kerkfotografie)](https://kerkfotografie.nl/doopsgezinde-singelkerk-amsterdam/) en [entreefoto Singel 452 (Wikimedia Commons)](https://commons.wikimedia.org/wiki/File:Doopsgezinde-Gemeente-exterior.jpg). Gevelindeling, lijsten, vensternissen, portaal, dakkapel en de overgang naar de dienststrook zijn naar foto of luchtfoto geschat. Delen van het achter- en zijaanbouwprofiel liggen verstopt tussen andere panden. De lage dakovergangen daar zijn vereenvoudigd met de AHN-vlakken en de zichtbare randen als basis. Kleine uitsprongen, roeden, ornamenten en hekwerk zijn weggelaten.

## Model en print

- `singelkerk-amsterdam.glb` gebruikt node `building:kerk` in meters. Zijruimten, langskap, geknikt dakschild, westelijke vleugel en Singelgang hebben afzonderlijke dakvlakken.
- `singelkerk-amsterdam-1-1000.stl` is ongeveer 53,16 × 28,01 × 17,50 mm met een vlakke bodem. Manifold meldt één gesloten lichaam met genus 0, 1.642 driehoeken en geen neerwaartse vlakken steiler dan 45° boven de bodem. Zichtbare openingen zijn nissen met schuin gevormde bovenzijde.
- Reproduceer vanuit de repo met `node scripts/generate-singelkerk-amsterdam.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.36755/4.88828/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 100 × 100 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1636 driehoeken zonder steungroepen. De previewgeometrie en de geëxporteerde kerk zijn identiek met beide steuninstellingen.
