# Nederlands Hervormde Kerk (Nieuw-Balinge)

Bakstenen zaalkerk aan de Verlengde Middenraai met een kleine dakruiter, een dwars aangebouwde vleugel en een vrijstaande klokkenstoel.

## Bestanden en plaatsing

- GLB in meters met twee afzonderlijke gesloten volumes, `building:kerk` en `building:klokkenstoel`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1731100000018151`. De terugvalhoogte voor het maaiveld is NAP +15,203 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant per volume.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-nederlands-hervormde-kerk-nieuw-balinge.mjs`.

## Bouwvorm en bronnen

De foto's van Gert Hardeman en het Reformatorisch Dagblad tonen zowel de dakruiter als de vrijstaande klokkenstoel. AHN6 en LoD2.2 geven de daken van kerk en zijvleugel. De ligging van de klokkenstoel volgt de luchtfoto. De hoogte is geschat op 7,35 m boven het plaatselijke maaiveld met behulp van de gevelbeelden. Voor de afdrukschaal zijn de poten verdikt en is de kleine klok weggelaten. De hoogste voor het model gebruikte AHN-cel ligt op NAP +26,649 m. De modeltop ligt op NAP +26,730 m, 11,53 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1731100000018151)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Gert Hardeman, voorgevel en klokkenstoel](https://www.ghardeman.nl/fotos600p/nieuw-balinge.htm)
- [Reformatorisch Dagblad, recente voorgevel](https://www.rd.nl/artikel/kerkgebouw-hervormd-nieuw-balinge-gesloten)
- [Nieuw-Balinge, adres en klokkenstoel](https://dorpnieuwbalinge.nl/kerken-nieuw-balinge/)

## Controle

De generator meldt `NoError` en genus 0 voor beide gesloten volumes. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk van de kerk overlapt afgerond 100,00% met de BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 98 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, met een brim van 3 mm, zonder steunmateriaal of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Voorgevel van de kerk, dakruiter en vrijstaande klokkenstoel.
- ZO — De twee haakse zadeldaken en de lage zijvleugel.
- NO — Aansluiting van de zijvleugel op de hoofdzaal.
- NW — Voorportaal en hoge vensterpartij, met links de klokkenstoel.
