# Petrus en Pauluskerk (Cothen)

De rooms-katholieke H.H. Petrus en Pauluskerk aan de Kerkweg 7 is een neogotische driebeukige kruiskerk uit 1905–1906, ontworpen door Wolter te Riele. De gemeente Wijk bij Duurstede registreert de kerk en de gekoppelde pastorie aan Rozenplantsoen 17 als gemeentelijke monumenten 7 en 8.

## Inmeting en modelopbouw

- RD-oorsprong `[149695, 445608]`. De lokale x-as draait 9,24° vanaf RD-oost en loopt van de westtoren naar het koor.
- Het model vervangt BAG-pand `0352100000002214` van 904,28 m². De horizontale modeldoorsnede bij de basis bedekt daarvan 900,62 m². Het vervangingspand omvat de kerk, de toren, de pastorie en de aansluitende lagere bouwdelen.
- AHN6 bevat op deze plek lege hoogterasters. AHN5 meet een maaiveld rond 5,48 m NAP, een nokhoogte van circa 22,4 m NAP voor het schip en 17,5 m NAP voor het dwarsschip. De pastorie heeft twee aansluitende kapvlakken waarvan de hoogste punten circa 19,8–20,1 m NAP halen.
- De hoogste terugkaatsing op de torenspits ligt op 50,252 m NAP. De modelspits eindigt op 49,02 m NAP zonder fijne bekroning. De westtoren bestaat uit twee vierkante geledingen, een overgangskap en een laat toelopende achtkante spits.
- Het schip, de lagere zijbeuken, het dwarsschip, het vijfzijdige koor en de gekoppelde pastorie volgen de BAG en de gemeten dakvlakken. Spitsboogvensters, de galmgaten, steunberen en het toegangsportaal volgen de schuine gevelbeelden.
- Geschat zijn het uiteinde van de spits en haar aansluiting op de torenschacht, de exacte posities en afmetingen van de deur-, venster- en galmnisprofielen en details van de lage aansluitingen. Het fijne maaswerk, de dakbekroning en het hekwerk zijn wegens hun geringe doorsnede vereenvoudigd of weggelaten.

## Controle

Vier renders vanuit NO, ZO, ZW en NW zijn vergeleken met de PDOK-reconstructie zoals geladen door de webshop en met schuine foto's. De dronefoto bevestigt de relatie tussen de toren, de driebeukige kerk en de gekoppelde pastorie. De lage standpunten tonen het vijfzijdige koor, de transeptvensters en de torengeledingen.

Het model bestaat uit één gesloten lichaam met genus 0 en 2.206 driehoeken. De controle op neerwaartse vlakken boven de vlakke basis vond geen vlakken waarvoor steun nodig is. Op 1:1000 meet de STL circa 43,4 × 36,4 × 44,3 mm.

```powershell
node scripts/generate-petrus-en-pauluskerk-cothen.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/51.99883/5.30995/200/1x1/0)

## Bronnen

- Gemeente Wijk bij Duurstede, kerk en pastorie. [Gemeentelijke monumentenlijst](https://www.wijkbijduurstede.nl/fileadmin/wijk_bij_duurstede/Monumenten/Lijst_gemeentelijke_monumenten_Gemeente_Wijk_bij_Duurstede_2022.pdf)
- Comité Wijk bij Duurstede, bouwgeschiedenis en torentype. [Open Monumentendag](https://www.openmonumentendag.nl/monument/h-h-petrus-en-pauluskerk-3/)
- Huidige parochie en bezoekadres. [PJ23 Cothen](https://pj23.nl/kerken/cothen/)
- Schuine gevelbeelden en dronefoto. [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Petrus_en_Pauluskerk_(Cothen)), [Reliwiki](https://www.reliwiki.nl/index.php/Cothen,_Kerkweg_7_-_Petrus_en_Paulus)
- Pandgrenzen, hoogten en luchtfoto. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0352100000002214), [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
