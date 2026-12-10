# Protestantse kerk (Stellendam)

Hervormde zaalkerk aan de Bosschieterstraat met een hoog schilddak, houten dakruiter en twee lagere zijvleugels.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0511100001944671`. De terugvalhoogte voor het maaiveld is NAP +0,655 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-protestantse-kerk-stellendam.mjs`.

## Bouwvorm en bronnen

De oorspronkelijke kerkzaal heeft een hoog schilddak. De twee zijvleugels en lagere uitbouwen volgen de huidige BAG-voetafdruk en LoD2.2. AHN4 en AHN5 leggen de hoogte van de dakruiter vast. De openingen van het houten klokkentorentje zijn ondiepe nissen. De hoogste voor het model gebruikte AHN-cel ligt op NAP +20,810 m. De modeltop ligt op NAP +20,920 m, 20,27 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0511100001944671)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/16269)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [RCE, bouwvorm en historische foto](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/16269)
- [Geloven in de Delta, voorgevel](https://www.gelovenindedelta.nl/kerkplekken/stellendam/)
- [Kerk en Orgel, zijvleugels](https://www.kerk-en-orgel.nl/record.php?action=display&id=6887)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 171 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Voorgevel met twee hoge vensters, entree en schilddak.
- ZO — Hoge hoofdkap, dakruiter en lagere zijvleugel.
- NO — Achterbouw en kruising van de lagere daken.
- NW — Noordelijke zijvleugel en de dakruiter in profiel.
