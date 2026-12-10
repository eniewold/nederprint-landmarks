# Keizersgrachtkerk (Amsterdam)

Keizersgrachtkerk met neovenetiaanse grachtgevel, zeven gekoppelde spitsboogvensters, roosvenster en twee kleine torenspitsen.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0363100012177272`. De terugvalhoogte voor het maaiveld is NAP +0,383 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-keizersgrachtkerk-amsterdam.mjs`.

## Bouwvorm en bronnen

Het brede portaal, het roosvenster, de rij van zeven vensters en de twee hoekspitsen volgen de vooraanzichten en de monumentbeschrijving. De twee lagere galerijstroken en de dakopbouw aan de achterzijde volgen de 3D BAG en AHN. Het orgelgedeelte is opgenomen als achterste bouwvolume. Geveldetails aan de ingebouwde en minder goed zichtbare zijde zijn vereenvoudigd. De hoogste bruikbare AHN-cel ligt op NAP +23,88 m. De modeltop ligt op NAP +24,53 m, 24,15 m boven de terugvalhoogte van het maaiveld.

Losse pirons, het ijzerwerk bij de entree en fijn maaswerk zijn op schaal 1:1000 weggelaten. De galerijstroken en het grachtfront behouden hun eigen dak- en gevelhoogtes.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012177272)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister 518347](https://monumentenregister.cultureelerfgoed.nl/monumenten/518347)
- [Keizersgrachtkerk, bouwgeschiedenis en houten orgeluitbouw](https://www.keizersgrachtkerk.nl/geschiedenis-van-de-keizersgrachtkerk/)
- [Amsterdam op de kaart, voorgevel en dienstgebouw](https://www.amsterdamopdekaart.nl/1850-1940/Keizersgracht/Keizersgrachtkerk)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 203 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
