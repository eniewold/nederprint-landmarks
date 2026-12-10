# Hervormde Kerk (Langerak)

Gotische dorpskerk aan de Lekdijk met westtoren, lagere dwarsarmen en driezijdig gesloten koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0694100000001009`. De terugvalhoogte voor het maaiveld is NAP +1,041 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-hervormde-kerk-langerak.mjs`.

## Bouwvorm en bronnen

De twee dwarsarmen zijn als afzonderlijke daken uitgewerkt. LoD2.2 en AHN6 vullen de ontbrekende cellen aan. De hoogte van de spitse torenkap is uit de gemeten flanken en LoD2.2 gereconstrueerd. Kerk en toren staan in hetzelfde BAG-pand. De hoogste voor het model gebruikte AHN-cel ligt op NAP +26,358 m. De modeltop ligt op NAP +27,280 m, 26,24 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0694100000001009)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/23931)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Rijksmonumentenregister, toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/23932)
- [Open Monumentendag Langerak, gevelbeelden](https://www.openmonumentendag.nl/monument/hervormde-kerk-langerak/)
- [Wikimedia Commons, fotocollectie](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Langerak)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 220 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westtoren, kerkportaal en de lagere dwarsarm.
- ZO — Koorsluiting en de overgang van de dwarskap naar het schip.
- NO — Driezijdig koor en de noordelijke dwarsarm met steunberen.
- NW — Vensters, steunberen en aansluiting van het schip op de toren.
