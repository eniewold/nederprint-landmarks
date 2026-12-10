# ’t Huis te Poort (Schiedam)

Oud-katholieke zaalkerk aan Dam 28 met een tuitgevel, hoge rondboogpartij en driezijdige apsis.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0606100000013312`. De terugvalhoogte voor het maaiveld is NAP +1,179 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-t-huis-te-poort-schiedam.mjs`.

## Bouwvorm en bronnen

Het model beslaat de kerkzaal en apsis, met de pastorie aan Dam 30 als afzonderlijk BAG-pand. De smalle tuitgevel geeft de lichte lisenen, gevelnis en deur in reliëf weer. AHN4, AHN5 en AHN6 bevestigen de doorgaande zadeldaknok en de iets hogere geveltop. De hoogste voor het model gebruikte AHN-cel ligt op NAP +17,772 m. De modeltop ligt op NAP +17,770 m, 16,59 m boven het BAG-maaiveld.

De fijne raamtracering en de belettering van de voorgevel zijn weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0606100000013312)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/525382)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Wikimedia Commons, RCE-gevelbeelden](https://commons.wikimedia.org/wiki/Category:%E2%80%98t_Huis_te_Poort_(Schiedam))
- [Open Monumentendagen Schiedam, voorgevel](https://www.sdam.nl/Portals/0/OpenMonumentendag-2023-Boekje-Def.pdf#page=18)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 139 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, met een brim van 3 mm, zonder steunmateriaal of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Tuitgevel en de doorlopende langskap.
- ZO — Diepe rondboogpartij boven de entree en zijvensters.
- NO — Driezijdige apsis met een lager dak.
- NW — Apsis, zolderopening en vensters in de lange gevel.
