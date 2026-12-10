# De Samenstroom (Meppel)

Neogotische kruiskerk aan de Groenmarkt met twee ongelijk hoge torens en een moderne ontmoetingsvleugel.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0119100000000308`. De terugvalhoogte voor het maaiveld is NAP +1,739 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-prot-gem-de-samenstroom-meppel.mjs`.

## Bouwvorm en bronnen

AHN6 levert metingen tot bijna aan de top van de hoofdspits. De gevelbeelden van de architect en de gemeentelijke kerkenvisie tonen de twee torens en de entree zoals die na de verbouwing zijn. De moderne vleugel en historische kerk delen één BAG-voetafdruk. Kleine dakdetails en de glasverdeling zijn vereenvoudigd. De hoogste voor het model gebruikte AHN-cel ligt op NAP +29,457 m. De modeltop ligt op NAP +29,620 m, 27,88 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0119100000000308)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Huls Architecten, gerealiseerde entree en gevelfoto](https://www.hulsarchitecten.nl/2022/06/02/opening-de-samenstroom-meppel/)
- [Protestantse Gemeente Meppel, bouwgeschiedenis](https://www.pgmeppel.nl/oude-kerk/)
- [Gemeente Meppel, kerkenvisie en schuine luchtfoto](https://api1.ibabs.eu/publicdownload.aspx?id=8da4ec12-0a85-43cc-822f-67fc2120fbde&site=Meppel#page=35)

## Controle

De generator meldt `NoError` en genus 0 voor het gesloten volume. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk van de kerk overlapt afgerond 100,00% met de BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 234 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Oude kruisvormige kap, de twee torens en de lagere aansluitingen.
- ZO — Hoge spits boven de kerk en het platte dak van de ontmoetingsvleugel.
- NO — Straatgevel met de twee torens en de boogvormige vensters.
- NW — Aansluiting van de nieuwe vleugel op de kerk, met het roosvenster.
