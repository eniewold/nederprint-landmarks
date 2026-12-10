# Sint Egidius (Abbenbroek)

Dorpskerk met ingebouwde westtoren, steunberen, zijbeuken met dwarsdaken en recht gesloten koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0568100000100181`. De terugvalhoogte voor het maaiveld is NAP -0,707 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-egidius-abbenbroek.mjs`.

## Bouwvorm en bronnen

AHN5 vult de ontbrekende meetstrook over de hoofdkap aan. De huidige torenbekroning, de rechte oostelijke koorsluiting en het ritme van de steunberen volgen de meetprofielen, luchtfoto en gevelbeelden. De hoogste gebruikte AHN-cel ligt op NAP +26,571 m. De modeltop ligt op NAP +26,550 m, 27,26 m boven het BAG-maaiveld.

De kleine deur- en venstertraceringen en de torenbekroning zijn vereenvoudigd.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0568100000100181)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/9356)
- [Nissewaardig, koor en zijgevel](https://www.nissewaardig.nl/voorne/album-abbenbroek/monumenten-abbenbroek)
- [Groot Nissewaard, gevelbeeld](https://www.grootnissewaard.nl/nieuws/algemeen/157650/kerk-abbenbroek-opent-deuren-voor-luisterend-oor)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [Dorpskerk Abbenbroek, vijf traveeën en dwarskappen](https://hhg-abbenbroek.nl/geschiedenis-kerkgebouw/)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 229 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

Ten opzichte van de ruwe 3D BAG-reconstructie bevat het landmark per aanzicht de volgende details.

- ZW — westtoren, spitsboogvensters en vijf dwarse zijbeukkappen.
- ZO — ritme van de steunberen en de rechte koorsluiting.
- NO — koorvensters en de steekkappen van de tweede zijbeuk.
- NW — westelijke entree, tentdak en de opeenvolgende zijbeukgevels.
