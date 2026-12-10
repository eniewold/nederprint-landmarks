# Doopsgezinde Kerk (Leeuwarden)

Schuilkerk aan de Wirdumerdijk met een samengestelde schildkap en classicistisch ingangsportiek uit 1832.

## Bestanden en plaatsing

- De GLB is in meters opgebouwd als één gesloten volume met de naam `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0080100000338421`. De terugvalhoogte voor het maaiveld is NAP +2,183 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant. De afmetingen zijn 31,4 bij 27,8 bij 13,9 mm.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-doopsgezinde-kerk-leeuwarden.mjs`.

## Bouwvorm en bronnen

De kap bestaat uit vier steile schilden en twee flauwe bovenvlakken. De positie en helling komen uit 3D BAG LoD2.2 en zijn gecontroleerd met AHN4, AHN5, AHN6 en de luchtfoto. De hoogste behouden AHN6-cel op de hoofdkap meet NAP +15,926 m. De modelnok ligt op NAP +15,772 m, 13,589 m boven het BAG-maaiveld. Bij de zuidoosthoek hoort de smalle strook in het model bij de lage aanbouw. De hoge punt die 3D BAG daar reconstrueert, valt samen met de rand van het aangrenzende hogere dak.

De foto’s van het Menno Simonsplein tonen het driehoekige fronton, de zuilen, het portaal en de flankerende rondboogvensters. Die onderdelen zijn als massief reliëf en ondiepe nissen uitgevoerd. De zij- en achtervleugels volgen de meetbare dak- en muurcontouren. Geveldetails van ingesloten zijden zijn vereenvoudigd omdat daarvoor geen bruikbare foto’s beschikbaar zijn.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0080100000338421)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/24478)
- [Visit Leeuwarden, foto van het ingangsportiek](https://www.visitleeuwarden.com/nl/locaties/314396027/doopsgezinde-kerk)
- [Geloven in Leeuwarden, voorgevel](https://www.geloveninleeuwarden.nl/12-doopsgezinde-gemeente-leeuwarden)
- [Monumenten in Nederland, bouwgeschiedenis](https://www.dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0100.php)
- [Wikimedia Commons, historische en recente foto’s](https://commons.wikimedia.org/wiki/Category:Doopsgezinde_kerk,_Leeuwarden)

## Controle

De generator meldt `NoError` en genus 0 voor één gesloten volume. De modelvoet overlapt afgerond 100,00% met de BAG-voetafdruk. Vier Blender-aanzichten zijn vergeleken met 3D BAG LoD2.2. Het aanvullende oostaanzicht laat het ingangsportiek zien. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°.

PrusaSlicer 2.9.7 met Arachne genereert 115 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal of printwaarschuwingen. De catalogus, GLB en STL zijn byte voor byte reproduceerbaar. Een fysieke proefprint staat nog open.
