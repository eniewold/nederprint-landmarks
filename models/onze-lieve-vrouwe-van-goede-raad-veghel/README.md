# Onze Lieve Vrouwe van Goede Raad (Veghel)

Driebeukige kruiskerk in Mariaheide met asymmetrisch torenfront, lage zijbeuken, vieringruiter en vierzijdig koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0860100001707556`. De terugvalhoogte voor het maaiveld is NAP +10,209 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-onze-lieve-vrouwe-van-goede-raad-veghel.mjs`.

## Bouwvorm en bronnen

De drie beuken, dwarsarmen en aanbouwen bij het koor volgen de BAG en de dakmetingen. De straatfoto’s tonen het asymmetrische front met de vierkante toren, het ronde hoektorentje en de grote gevelvensters. De hogere delen van de klokkentoren zijn aangevuld op basis van het DSM en de foto's. De afbeelding van de zijde bij de pastorie maakt de kapverdeling zichtbaar. Onder de bomen blijven de geveldetails bij het koor vereenvoudigd. De hoogste bruikbare AHN-cel ligt op NAP +42,32 m. De modeltop ligt op NAP +43,18 m, 32,97 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 521250](https://monumentenregister.cultureelerfgoed.nl/monumenten/521250)
- [Wikimedia Commons, historische en recente aanzichten](https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw_van_Goede_Raadkerk%2C_Mariaheide)
- [Open Monumentendag, voorgevel en dwarsarm](https://www.openmonumentendag.nl/monument/rk-kerk-onze-lieve-vrouw-van-goede-raad/)
- [RCE, zijde bij de pastorie](https://kennis.cultureelerfgoed.nl/index.php/Bestand:Mariaheide,_O.L._Vrouw_van_Goede_Raad.jpeg)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0860100001707556), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 277 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
