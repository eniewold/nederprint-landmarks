# Elleboogkerk (Amersfoort)

De voormalige rooms-katholieke Elleboogkerk aan de Langegracht 36 is rijksmonument 7955. De neoclassicistische voorgevel dateert uit 1820. Dit model geeft de huidige toestand weer, met de na de brand van 2007 herbouwde kap en toren. In het midden van het afgeplatte dak ligt sinds de herbouw een glazen lichtstrook.

## Inmeting en modelopbouw

- RD-oorsprong `[154966, 463232]`. De lokale x-as draait 22,50° vanaf RD-oost en loopt naar de Langegracht. De grondpunten liggen langs de voet van het gebouw, aan de landzijde van de kade.
- Het model vervangt BAG-pand `0307100000338646` van 912,93 m². De horizontale modeldoorsnede bij de basis bedekt daarvan 910,13 m². De modeldoorsnede overlapt geen aangrenzende BAG-panden.
- AHN6 leverde op deze plek lege hoogterasters. De AHN5-meting van na de herbouw geeft circa 18,90 m NAP voor de glazen middenstrook en 35,811 m NAP als hoogste torenretour. Voor de oorsprong is 2,05 m NAP aangehouden op basis van het straatniveau bij de voorgevel. Het terrein rond de voet loopt op van circa 1,8 m NAP aan de Langegracht tot circa 3,1 m NAP aan de achterzijde.
- Het schip volgt de gemeten dakvlakken. Het model bevat de niet-haakse voorgevel, de naar voren springende middenpartij met timpaan en portaal, het smallere koor, de verschillende dwarse kappen en de platte zij- en achterbouw binnen hetzelfde BAG-pand.
- De tweedelige achtkante toren is samengesteld uit een gemetselde voet, een geleding met galmgaten, een smallere lantaarn en de spits. De modelspits eindigt op 35,20 m NAP zonder windhaan. Balkjes en openingen van de lantaarn zijn als ondiep reliëf uitgevoerd om de toren één doorlopend bouwdeel te laten vormen.
- Geschat zijn de afzonderlijke hoogten en breedten van de torengeledingen tussen de gemeten hoogtepunten, de exacte posities en afmetingen van de vensters en delen van de minder goed zichtbare koor- en zijbeukaansluitingen. De raamroeden, lamellen, balustrade en windhaan zijn vereenvoudigd of weggelaten vanwege hun geringe doorsnede. De glazen strook is weergegeven als vlak dakdeel.

## Controle

Vier renders vanuit NO, ZO, ZW en NW zijn vergeleken met de PDOK-reconstructie zoals geladen door de webshop en met schuine gevelbeelden. AHN5, de BAG-dakvlakken en actuele luchtfoto zijn gebruikt voor de grotendeels besloten achterzijde. De foto's uit 2014 en de foto's van het architectenbureau geven de voltooide toren, het timpaan en de lichtstrook weer. De foto van het koor van vóór het herstel dient als aanvullende bron voor de venstervorm.

Het model bestaat uit één gesloten lichaam met genus 0 en 1.614 driehoeken. De controle op neerwaartse vlakken boven de vlakke basis vond geen vlakken waarvoor steun nodig is. Op 1:1000 meet de STL circa 55,4 × 22,2 × 34,0 mm.

```powershell
node scripts/generate-elleboogkerk-amersfoort.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.15726/5.38671/200/1x1/0)

## Bronnen

- Rijksmonumentenregister, bouwjaar en architectonische omschrijving. [Rijksmonument 7955](https://monumentenregister.cultureelerfgoed.nl/monumenten/7955)
- Restauratieontwerp en actuele beelden. [VB Erfgoed & Architectuur](https://vberfgoedarchitectuur.nl/top/elleboogkerk-amersfoort/)
- Herbouw van de schuine voorgevel en de afgeplatte kap met glazen middenstrook. [Technische bouwbeschrijving via Lüning](https://luning.nl/wp-content/uploads/2023/12/2012-10-01-Elleboogkerk-Amersfoort-Bouwwereld-1.pdf)
- Huidige functie en herstel van de kap. [Tijd voor Amersfoort](https://www.tijdvooramersfoort.nl/nl/locaties/2713961292/elleboogkerk)
- Schuine gevelbeelden van de herbouwde kerk en historische beelden. [Beeldcollectie Elleboogkerk](https://commons.wikimedia.org/wiki/Category:Elleboogkerk)
- Omtrek, hoogte en dakvlakken. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0307100000338646), [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
