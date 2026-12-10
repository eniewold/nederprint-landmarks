# Sint-Agneskerk (Amsterdam)

Neoromaanse kruisbasiliek met rond koor en vrijstaande vierkante klokkentoren aan de Amstelveenseweg.

## Bestanden en plaatsing

- GLB in meters met twee gesloten volumes, `building:kerk` en `building:toren`. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt de BAG-panden `0363100012166358` en `0363100012197426`. De terugvalhoogte voor het maaiveld is NAP +0,526 m.
- De STL op schaal 1:1000 bevat twee losse onderdelen met vlakke onderkanten en behoudt hun positie ten opzichte van elkaar.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-agneskerk-amsterdam.mjs`.

## Bouwvorm en bronnen

De voorgevel en de Cornelis Krusemanstraat zijn herkenbaar aan de rondboogvensters, portalen en lagere dwarskap. De ronde abside, koorkapellen en traptoren volgen de dakmetingen en de monumentbeschrijving. Het kerkgebouw en de vrijstaande klokkentoren hebben elk een eigen BAG-pand. De pastorie is afzonderlijk geregistreerd en blijft zichtbaar als bestaand BAG-pand. De toren behoudt de oorspronkelijke afstand tot de kerk. De hoogste bruikbare AHN-cel ligt op NAP +40,48 m. De modeltop ligt op NAP +40,86 m, 40,33 m boven de terugvalhoogte van het maaiveld.

De arcades zijn als gesloten reliëf uitgevoerd. Dunne balkonhekken, klokkenwijzers en het kruis boven de klokkentoren zijn vereenvoudigd voor schaal 1:1000.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012166358)
- [3D BAG-gegevens van de klokkentoren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012197426)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister 505910](https://monumentenregister.cultureelerfgoed.nl/monumenten/505910)
- [Amsterdam op de kaart, gevel in twee richtingen en pastorie](https://amsterdamopdekaart.nl/1850-1940/Amstelveenseweg/Agneskerk)
- [De andere kaart van Amsterdam, Cornelis Krusemanstraat](https://deanderekaart.amsterdam/en/map/AGN01-st-agnes-ciborium)

## Controle

De generator meldt `NoError` en twee gesloten delen met elk genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met de gezamenlijke BAG-contour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 338 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. De slicertest gebruikt een brim van 5 mm. Een fysieke proefprint is nog niet uitgevoerd.
