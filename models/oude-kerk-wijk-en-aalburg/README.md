# Oude Kerk Aalburg in Wijk en Aalburg

De Oude Kerk aan de Maasdijk 57 in Aalburg is rijksmonument 6805. De gotische kerk heeft een oorsprong in de veertiende eeuw en is na brand in 1630 herbouwd. De toren kreeg een hogere klokkenverdieping. Stichting Oude Kerk Aalburg beheert het gebouw voor onder meer culturele activiteiten en bijzondere diensten.

## Maten, oriëntatie en bronnen

- De actieve BAG-omtrekken zijn `0738100000002958` voor het kerkgebouw en `0738100000003699` voor de direct aansluitende westtoren. De modelvoet dekt 99,57% van het gezamenlijke BAG-oppervlak. Van de modelvoet ligt 99,50% binnen de gezamenlijke BAG-omtrek.
- De RD-oorsprong ligt op (137630, 418201). De lokale +X-as volgt de hoofdnok van de westtoren naar het koor (+23,5572° vanaf RD-X). De veertien geldige AHN-DTM-monsters rondom het gebouw liggen tussen NAP +3,780 en +5,115 m, met een mediaan NAP +4,018 m. De hogere monsters liggen aan de dijkzijde. De modelvoet ligt op NAP +3,55 m (`groundOffsetMetres: -0.47`).
- AHN-DSM en 3D BAG plaatsen de schipnok rond NAP +15,8 m, de nok van de noordelijke dwarskap rond NAP +11,18 m en de voet van de torenkap rond NAP +19,64 m. De drievlakkige koorsluiting volgt de gemeten dakvlakken.
- **Geschat.** De AHN heeft gaten op de smalle, steile leien torenkap en meet tot NAP +32,51 m. De bovenzijde van de leien naald is op basis van het profiel en schuine foto’s afgerond op NAP +32,70 m. De brede kapvoet en overgang naar een achtzijdige naald, de uurwerknissen, gekoppelde galmgaten, de waterlijst, verlaagde spitsboogvensters en steunbeerkappen zijn uit foto’s vereenvoudigd. Het ijzerwerk boven de spits, het fijne venstermaaswerk en de losse inrichting van het kerkhof zijn weggelaten.

## Bestanden en controle

Genereer met `node scripts/generate-oude-kerk-wijk-en-aalburg.mjs` vanuit de landmarkrepo. De GLB is in meters met Y omhoog en node `building:kerk`. De STL op 1:1000 meet 27,24 × 16,70 × 29,15 mm. Het geheel is één gesloten manifold (genus 0, 1812 driehoeken). De generator stopt zodra `downFaces` een neerwaarts vlak boven de vlakke voet vindt.

De vergelijking uit noordoost, zuidoost, zuidwest en noordwest met de PDOK-weergave en schuine bronfoto’s controleerde de achtzijdige, ingesnoerde spits, de doorlopende kap, de steunberen rondom het koor en de dwarskap van de noordelijke aanbouw. [Controlekaart](http://localhost:3000/kaart/51.75225/5.13564/200/1x1/0)

- [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000002958) · [3D BAG toren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000003699) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/6805) · [Kerkenpaspoort gemeente Altena](https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=15) · [Stichting Oude Kerk Aalburg](https://www.oudekerkaalburg.nl/)
- [Schuine bronfoto’s op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Aalburg))

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.75225/5.13564/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1812 driehoeken zonder steungroepen. Kerk en aansluitende toren beslaan twee BAG-panden en vormen samen één printvolume.
