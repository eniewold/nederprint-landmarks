# De Papegaai (Amsterdam)

De Papegaai aan de Kalverstraat met smalle gotische entree, ingebouwde hallenkerk, achtervleugels en dakruiter.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0363100012253747`. De terugvalhoogte voor het maaiveld is NAP +1,325 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-de-papegaai-amsterdam.mjs`.

## Bouwvorm en bronnen

De kerkzaal en de smalle doorgang aan de Kalverstraat volgen de BAG en de gemeten dakvlakken. Het huidige portaal en de hoge raamnis volgen de foto’s van de Kalverstraat. De hoekvleugels binnen hetzelfde BAG-pand zijn met hun afzonderlijke hoogtes gemodelleerd. De dakruiter is aangevuld met de AHN-metingen en de zichtlijn vanaf de Nieuwezijds Voorburgwal. De geveldetails bij de ingesloten bouwdelen zijn vereenvoudigd. De hoogste bruikbare AHN-cel ligt op NAP +32,29 m. De modeltop ligt op NAP +32,52 m, 31,20 m boven de terugvalhoogte van het maaiveld.

Losse gevelbeeldjes, fijn maaswerk en kruisbloemen zijn op printschaal als reliëf vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012253747)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister 2147](https://monumentenregister.cultureelerfgoed.nl/monumenten/2147)
- [Amsterdam Monumentenstad, bouwfasen en dakruiter](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=4361)
- [Amsterdam op de kaart, Kalverstraat en portaal](https://amsterdamopdekaart.nl/1850-1940/Kalverstraat/De_Papegaai)
- [Gemeente Amsterdam, geschiedenis en gevelbeelden](https://www.amsterdam.nl/nieuws/erfgoed-week/omd-schuilkerken/)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 262 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
