# Doopsgezinde kerk (Damwâld)

Doopsgezinde vermaning aan de Doniawei, met een lang zadeldak, een noordelijke ingang en een haaks aangebouwde vleugel.

## Bestanden en plaatsing

- De GLB is in meters opgebouwd als één gesloten volume met de naam `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1891100001636889`. De terugvalhoogte voor het maaiveld is NAP +1,872 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-doopsgezinde-kerk-damwald.mjs`.

## Bouwvorm en bronnen

De foto van de vermaning in Noordelijk Oostergo toont de straatgevel met vier hoge vensters en de ingang aan de Doniawei. De kappen en de achterbouw volgen de actuele BAG, 3D BAG en luchtfoto. De hoge uitschieters aan de oostelijke gevel in het AHN komen overeen met boomkronen. Het model gebruikt het regelmatige hoogteprofiel van de nok. De gevelsteen is als eenvoudig vlak weergegeven. De hoogste voor het model gebruikte AHN-meting ligt op NAP +12,270 m. De modeltop ligt op NAP +12,340 m, 10,47 m boven het BAG-maaiveld.

Fijne glasroeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1891100001636889)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [DBNL, Noordelijk Oostergo en gevelfoto](https://www.dbnl.org/tekst/berg229noor03_01/berg229noor03_01_0009.php#p57)
- [Wikimedia Commons, beeldbank](https://commons.wikimedia.org/wiki/Category:Doopsgezinde_kerk,_Damwâld)
- [Gemeente Dantumadiel, adres vermaning](https://www.dantumadiel.frl/stembureaus)

## Controle

De generator meldt `NoError` en genus 0 voor het gesloten volume. De catalogus, GLB en STL zijn byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met 3D BAG LoD2.2.

PrusaSlicer 2.9.7 met Arachne genereert 89 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. De slicer meldt geen waarschuwingen en genereert geen steunmateriaal. Een fysieke proefprint staat nog open.

- ZW — Schip en achterbouw.
- ZO — Aansluiting van de twee kappen.
- NO — Hoofdvolume en vensters.
- NW — Kap van het schip en lage aanbouwen.
