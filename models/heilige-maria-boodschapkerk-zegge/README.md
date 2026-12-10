# Heilige Maria Boodschapkerk (Zegge)

Neogotische kruiskerk in Zegge met westtoren, hoge vieringruiter en vijfzijdig koor aan de straat. De pastorie en verbindingsvleugel zijn erbij gemodelleerd.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0840100000275917`. De terugvalhoogte voor het maaiveld is NAP +5,016 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-heilige-maria-boodschapkerk-zegge.mjs`.

## Bouwvorm en bronnen

De 3D BAG en PDOK-luchtfoto tonen de kerk, de pastorie en de verbindingsbebouwing als één BAG-pand. De kapvlakken en hoogtes van de achterbouw zijn gemeten. De gevelbeelden en restauratiefoto’s geven de spitsen van de westtoren en de vieringruiter. Hun toppen zijn geschat uit de verhoudingen op schuine foto’s, omdat de hoogste delen ontbreken in het DSM. De kapel aan de overkant heeft een eigen BAG-pand en een afzonderlijk landmark. De hoogste bruikbare AHN-cel ligt op NAP +34,44 m. De modeltop ligt op NAP +44,60 m, 39,58 m boven de terugvalhoogte van het maaiveld.

Het open houtwerk van de vieringruiter is als gesloten volume weergegeven. Dunne kruisen en windvanen zijn weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0840100000275917)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister 525725](https://monumentenregister.cultureelerfgoed.nl/monumenten/525725)
- [RCE, kerk en pastorie](https://kennis.cultureelerfgoed.nl/index.php/Complexen/517055)
- [De Bonth Van Hulten, restauratiefoto’s](https://www.debonthvanhulten.nl/nl/projecten/vieringtoren-van-de-maria-boodschapkerk)
- [BN DeStem, kerk en pastorie](https://www.bndestem.nl/rucphen/historische-kerk-op-de-zeg-dreigt-te-sluiten-financiele-zorgen-drukken-zwaar-op-parochie~aa694b50/)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 332 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
