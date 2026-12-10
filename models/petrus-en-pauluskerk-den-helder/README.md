# Petrus en Pauluskerk (Den Helder)

Waterstaatskerk met ingezwenkte voorgevel, achtzijdige dakruiter en aangebouwde pastorie met samengestelde kap.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0400100000030242`. De terugvalhoogte voor het maaiveld is NAP +0,397 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-petrus-en-pauluskerk-den-helder.mjs`.

## Bouwvorm en bronnen

Het kerkenpaspoort en de parochiebrochure dateren de kerk op 1839–1840. De verbonden pastorie en het lage achtervolume liggen binnen hetzelfde BAG-pand. De kapvorm van de pastorie volgt de luchtfoto en LoD2.2. De vensterverdeling aan de tuin en achterzijde is deels gereconstrueerd. De hoogste AHN-cel binnen de BAG-contour ligt op NAP +27,595 m. De modeltop ligt op NAP +27,680 m, 27,28 m boven de terugvalhoogte van het maaiveld.

Kruis, raamroeden en fijn reliëf in het medaillon zijn vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0400100000030242)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/21388)
- [RCE, bouwvorm](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/21388)
- [Gemeente Den Helder, kerkenpaspoort](https://www.denhelder.nl/dsresource?objectid=f4e40c13-f4fb-4e40-accd-270c8ec45071&type=pdf#page=31)
- [Parochie, geschiedenis en voorgevel](https://www.mariasterrederzee-denhelder.nl/wp-content/uploads/2019/09/20190925-Brochure-Petrus-en-Pauluskerk-Totaal.pdf#page=3)
- [Visit Kop van Holland, gevelbeelden](https://visitkopvanholland.nl/locaties/heilige-petrus-en-pauluskerk/)
- [Wikimedia Commons, gevelbeelden](https://commons.wikimedia.org/wiki/Category:Petrus_en_Pauluskerk_(Den_Helder))

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 229 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
