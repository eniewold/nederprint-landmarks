# Hervormde Kerk (Nieuwe-Tonge)

Eenbeukige kruiskerk aan de Kerkring met vijfzijdig koor, consistorie en gedrongen westtoren met balustrade en achtzijdige spits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt de BAG-panden `0559100000004347` en `0559100000008490`. De terugvalhoogte voor het maaiveld is NAP +0,329 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-hervormde-kerk-nieuwe-tonge.mjs`.

## Bouwvorm en bronnen

De kerk en westtoren hebben afzonderlijke BAG-contouren. Beide zijn opgenomen. AHN4 en AHN5 vullen de ontbrekende meetpunten aan, waaronder de torenspits die in LoD2.2 ontbreekt. De balustrade is voor de printschaal als gesloten torenrand weergegeven. De hoogste voor het model gebruikte AHN-cel ligt op NAP +28,379 m. De modeltop ligt op NAP +28,730 m, 28,40 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0559100000004347)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/29798)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Open Monumentendag Nieuwe-Tonge](https://www.openmonumentendag.nl/monument/hervormde-kerk-67/)
- [Wikimedia Commons, fotocollectie](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Nieuwe-Tonge)
- [Monumenten in Nederland, toren en bouwvorm](https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0108.php)
- [3D BAG-gegevens van de westtoren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0559100000008490)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de gecombineerde BAG-broncontouren. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 239 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westtoren met vlakke rand en achtzijdige spits, en zuidelijke dwarsarm.
- ZO — Zuidoostelijke dwarskap, koorsluiting en steunberen.
- NO — Vijfzijdig koor, noordelijke dwarsarm en lage consistorie.
- NW — Westtoren en aansluiting van de beide schipdelen.
