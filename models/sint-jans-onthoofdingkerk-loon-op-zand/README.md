# Sint-Jans Onthoofdingkerk (Loon op Zand)

Sint-Jans Onthoofdingkerk in Loon op Zand met gotische westtoren, dwarspand, lager driezijdig koor en de aangebouwde volumes aan de koorzijde.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0809100000005173`. De terugvalhoogte voor het maaiveld is NAP +11,872 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-jans-onthoofdingkerk-loon-op-zand.mjs`.

## Bouwvorm en bronnen

Bij de hoge westtoren valt het midden van de spits in het AHN5-meetgat. De bruikbare hoogten van circa NAP +45,5 m liggen rond de dakvoet. Voor de top is de 57 m boven maaiveld uit de Canon van de gemeente Loon op Zand gebruikt. Het Rijksmonumentenregister beschrijft het lagere driezijdige koor met moderne aanbouwen. De contour, lagere daken en aansluiting aan de kant van het koetshuis volgen de 3D BAG, PDOK-luchtfoto en het schuine luchtbeeld van het complex. Fijne geveldetails bij de verbinding zijn vereenvoudigd. De hoogste lokale AHN5-meting op de toren ligt op NAP +45,55 m. De modeltop ligt op NAP +68,87 m, 57,00 m boven de terugvalhoogte van het maaiveld. De hoogste bekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 26169](https://monumentenregister.cultureelerfgoed.nl/monumenten/26169)
- [Canon van de gemeente Loon op Zand, hoogte van de kerktoren](https://deketsheuvel.club-assistent.nl/back-site/upload/deketsheuvel/content/Kindercanon-Loon-op-Zand-2018.pdf#page=10)
- [Gemeente Loon op Zand, Kerkenvisie](https://www.loonopzand.nl/fileadmin/redacteuren/internet/Verhuizen-Wonen-Belastingen/Projecten/Kerkenvisie/16.a._Bijlage_1._Vast_te_stellen_Kerkenvisie_Loon_op_Zand.pdf#page=42)
- [Heemkundekring Loon op ’t Sandt, kerkgeschiedenis en beeld](https://heemkundekringloonoptsandt.nl/monumenten-3/kerk-sint-jans-onthoofding/)
- [Brabants Dagblad, schuin luchtbeeld van de kerk en aanbouwen](https://www.bd.nl/loon-op-zand/winkels-horeca-en-cultuur-in-loon-op-zand-willen-open-wij-kunnen-lokale-ondernemers-niet-missen~a92f022f/167454147/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0809100000005173), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
