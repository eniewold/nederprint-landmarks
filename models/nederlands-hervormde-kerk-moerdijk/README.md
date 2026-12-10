# Nederlands Hervormde Kerk (Moerdijk)

Hervormde kerk aan het Wilhelminaplein in Moerdijk met aangebouwde pastorie onder het gedeelde hoofddak, een dakruiter en lagere achtervolumes.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1709100000026007`. De terugvalhoogte voor het maaiveld is NAP +0,275 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-nederlands-hervormde-kerk-moerdijk.mjs`.

## Bouwvorm en bronnen

De gemeente en de cultuurroute beschrijven het kerkgebouw en de pastorie als één geheel. De gedeelde kap, lagere achterkap en platte aanbouw volgen de huidige BAG, LoD2.2 en PDOK-luchtfoto. Straatfoto’s bepalen de rondboogramen en dakruiter. De hoogste AHN-treffer raakt de dakruiter. De smalle bekroning is geschat vanaf de foto’s. Beperkt zichtbare details aan de achterste pastoriegevel zijn vereenvoudigd. De gebruikte AHN5-meting op de toren of dakruiter ligt op NAP +13,72 m. De modeltop ligt op NAP +15,05 m, 14,78 m boven de terugvalhoogte van het maaiveld. Fijne spitsbekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 23678](https://monumentenregister.cultureelerfgoed.nl/monumenten/23678)
- [Gemeente Moerdijk, kerk en pastorie](https://www.moerdijk.nl/en/bestuur-organisatie/monumenten-en-cultuurhistorie/monumenten/nederlands-hervormde-kerk/)
- [Cultuur Moerdijk, aanzicht vanaf het plein](https://cultuurmoerdijk.nl/k-c-route-oud/protestantse-kerk-moerdijk-2015-2)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1709100000026007), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
