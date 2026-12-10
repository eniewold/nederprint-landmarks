# Hervormde Kerk (Oude-Tonge)

Laatgotische kerk aan de Kerkring met hoge noordbeuk, lager vijfzijdig koor, sacristie en westtoren met lantaarn.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-panden `0580100000240494` en `0580100000247875`. De terugvalhoogte voor het maaiveld is NAP +0,772 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-hervormde-kerk-oude-tonge.mjs`.

## Bouwvorm en bronnen

De grondcontour combineert het schip met het afzonderlijke BAG-pand van de westtoren. AHN4, AHN5 en LoD2.2 vullen elkaars meetgaten aan. De westtoren, lantaarn en niveaus van de afzonderlijke kappen volgen de gemeten hoogteprofielen en gevelbeelden. De lantaarnopeningen blijven als nissen herkenbaar op printschaal. De hoogste voor het model gebruikte AHN-cel ligt op NAP +36,071 m. De modeltop ligt op NAP +35,810 m, 35,04 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0580100000240494)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/31708)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Rijksmonumentenregister, westtoren](https://monumentenregister.cultureelerfgoed.nl/monumenten/31709)
- [Hervormde Gemeente, kerkgebouw](https://hervormdoudetonge.nl/kerkgebouw/)
- [Wikimedia Commons, gevelbeelden](https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Oude-Tonge))
- [3D BAG-gegevens van de westtoren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0580100000247875)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 294 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal, brim of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westtoren met lantaarn, spits en aansluiting op het schip.
- ZO — Lager koor en de hoge langskap van het schip.
- NO — Vijfzijdig koor, noordbeuk en lagere sacristie.
- NW — Afzonderlijke kappen van de beuken en de westtoren.
