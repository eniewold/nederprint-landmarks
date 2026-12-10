# Bonifatiuskerk (Elden, Arnhem)

Witgepleisterde zaalkerk in Elden met een rechtgesloten schip en een middeleeuwse westtoren met steile spits.

## Bestanden en plaatsing

- De GLB is in meters opgebouwd als één gesloten volume met de naam `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0202100000219986`. De terugvalhoogte voor het maaiveld is NAP +10,857 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-bonifatiuskerk-arnhem.mjs`.

## Bouwvorm en bronnen

AHN5 en AHN6 geven aanvullende dakpunten die in het oudere PDOK-profiel ontbreken. De top op NAP +34,60 m is geschat uit de versmalling van de gemeten spits en vergeleken met zij- en vooraanzichten. De drie torengeledingen, het westelijke ingangsvolume en het zijportaal en de oostelijke topgevel volgen de bouwbeschrijving. De woerd blijft onderdeel van het kaartterrein. De hoogste voor het model gebruikte AHN-meting ligt op NAP +33,704 m. De modeltop ligt op NAP +34,600 m, 23,74 m boven het BAG-maaiveld.

Fijne glasroeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0202100000219986)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/8385)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Protestantse Gemeente De Rank, bouwgeschiedenis](https://gemeentederankarnhem.nl/elden/kerkgebouw/historie-bonifatiuskerk/)
- [Toelichting beschermd dorpsgezicht Elden, foto’s](https://www.eldenonline.nl/wp-content/uploads/2024/05/Toelichting-beschermd-dorpsgezicht-Elden.pdf#page=21)
- [Wikimedia Commons, beeldbank](https://commons.wikimedia.org/wiki/Category:Bonifatiuskerk,_Arnhem)

## Controle

De generator meldt `NoError` en genus 0 voor het gesloten volume. De catalogus, GLB en STL zijn byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met 3D BAG LoD2.2.

PrusaSlicer 2.9.7 met Arachne genereert 200 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, met een brim van 3 mm. De slicer meldt geen waarschuwingen en genereert geen steunmateriaal. Een fysieke proefprint staat nog open.

- ZW — Westtoren met portaal.
- ZO — Rechtgesloten oostgevel.
- NO — Schip en zijportaal.
- NW — Westtoren met boogopeningen.
