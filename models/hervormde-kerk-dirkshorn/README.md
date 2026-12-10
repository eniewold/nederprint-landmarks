# Hervormde Kerk (Dirkshorn)

Eclectische zaalkerk met aangezette kopgevels, rondboogvensters en een grotendeels ingebouwde toren met achtzijdige lantaarn en naaldspits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0395100000007463`. De terugvalhoogte voor het maaiveld is NAP -0,531 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-hervormde-kerk-dirkshorn.mjs`.

## Bouwvorm en bronnen

Het register beschrijft zes traveeën per zijgevel, drie klokkenfrontons en de asymmetrische indeling van de zuidgevel. Die details zijn aangevuld op de dakvorm uit BAG en luchtfoto. De hoogte volgt het compacte AHN-profiel van de spits, waarbij de hoogste cel ook de windvaan kan bevatten. De hoogste AHN-cel binnen de BAG-contour ligt op NAP +34,266 m. De modeltop ligt op NAP +33,520 m, 34,05 m boven de terugvalhoogte van het maaiveld.

Windvaan, fijn zandsteenreliëf en venstertraceringen zijn vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0395100000007463)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/498906)
- [Wikimedia Commons, gevelbeelden](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Dirkshorn)
- [Klokkenwiki, toren en uurwerk](https://klokkenwiki.nl/Dirkshorn_gem._Schagen_-_Hervormde_Kerk_en_toren.)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 286 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm en een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
