# Kerk van de H.H. Jacobus en Augustinus ('s-Gravenhage)

Oud-katholieke schuilkerk aan de Juffrouw Idastraat met een afgewolfde kerkzaal, lagere doorgangen en een smalle straatvleugel.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0518100000307537`. De terugvalhoogte voor het maaiveld is NAP +2,828 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-kerk-van-de-hh-jacobus-en-augustinus-s-gravenhage.mjs`.

## Bouwvorm en bronnen

De kerkzaal ligt achter de straatbebouwing. De binnenterreinvolumes, het afgeknotte dak en de straatvleugel zijn op LoD2.2 en de luchtfoto gebaseerd. De vensterverdeling is vereenvoudigd waar de gevels ingesloten zijn. De doorlopende kap is getoetst aan AHN6. De hoogste gebruikte AHN-cel ligt op NAP +21,606 m. De modeltop ligt op NAP +21,470 m, 18,64 m boven het BAG-maaiveld.

Fijne roeden en geprofileerde omlijstingen zijn vereenvoudigd. Het model omvat de kerkzaal, straatvleugel en bijruimten binnen het geregistreerde kerkgebouw.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000307537)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/17604)
- [Monumentenzorg Den Haag, straatgevel en interieur](https://monumentenzorgdenhaag.nl/monumenten/juffrouw-idastraat-7-en-7a)
- [DenHaag.com, ligging en historie](https://denhaag.com/nl/oud-katholieke-schuilkerk-van-de-hh-jacobus-en-augustinus-0)
- [Haags Orgel Kontakt, kerk en interieur](https://www.haagsorgelkontakt.nl/locatie/id/9/oud-katholieke-kerk/)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 157 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

Ten opzichte van de ruwe 3D BAG-reconstructie bevat het landmark per aanzicht de volgende details.

- ZW — afgewolfde kap met achterste uitbouwen.
- ZO — kerkvensters aan het binnenterrein en de smalle straatvleugel.
- NO — overgang van kerkzaal naar lagere doorgang.
- NW — vensterritme, zijwand en de ligging van de afgeknotte kap.
