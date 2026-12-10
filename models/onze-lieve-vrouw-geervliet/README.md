# Onze Lieve Vrouwekerk (Geervliet)

Kerk met een brede schipkap, dwarsschip, diep driezijdig koor en westtoren met houten lantaarn en ingesnoerde spits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0568100000100162`. De terugvalhoogte voor het maaiveld is NAP -0,064 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-onze-lieve-vrouw-geervliet.mjs`.

## Bouwvorm en bronnen

De lange koorkap, beide dwarskappen en lage aanbouwen volgen LoD2.2 en de luchtfoto. De bovenbouw van de toren is hersteld met AHN4 en AHN5 en de beelden vanaf het Kerkplein. De broncontour omvat de toren en het kerkgebouw. De hoogste voor het model gebruikte AHN-cel ligt op NAP +37,795 m. De modeltop ligt op NAP +37,850 m, 37,91 m boven het BAG-maaiveld.

Fijne roeden en dunne torenbekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0568100000100162)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/9366)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Nissewaardig, bouwvorm en gevelbeelden](https://www.nissewaardig.nl/putten/album-geervliet/monumenten-geervliet)
- [Open Monumentendag Geervliet](https://www.openmonumentendag.nl/monument/onze-lieve-vrouwe-kerk-geervliet/)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 318 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westfront met torenspits en zijvolumes.
- ZO — Dwarsschip, lage aanbouw en diep koor.
- NO — Driezijdige koorsluiting en noordelijke dwarskap.
- NW — Zijvensters, steunberen en lengte van de schipkap.
