# Sint-Lambertuskerk in Zijtaart

De rooms-katholieke kerk aan Pastoor Clercxstraat 69 in Zijtaart is in 1871–1872 gebouwd naar ontwerp van H.J. van Tulder. De parochie vermeldt de inwijding met Pasen 1872. Bezoek Meierijstad schrijft de toren uit 1872 toe aan Jan Verbruggen. De gemeente registreert de kerk als gemeentelijk monument G0147. Het model behoudt de Kanzo-slug `sint-lambertuskerk-veghel-2`.

## Maten, oriëntatie en bronnen

- De actieve BAG-omtrek van pand `0860100001101371` omvat het schip, het koor, de voorste toren en de lage aangebouwde dienstruimten. De voormalige pastorie naast de kerk heeft een eigen BAG-omtrek. De vloer van het model dekt 477,63 m² van 484,52 m² BAG-oppervlak (98,58%). Van het modeloppervlak ligt 99,43% in de BAG-omtrek.
- De RD-oorsprong ligt op (165684, 400379). De lokale +X-as volgt de hoofdnok naar de ingangstoren in het oostnoordoosten (+23,3866° vanaf RD-X). De twaalf AHN-DTM-monsters rondom de gevels liggen tussen NAP +10,607 en +10,844 m, met een mediaan rond +10,71 m. De modelvoet ligt op NAP +10,48 m (`groundOffsetMetres: -0.23`).
- AHN-DSM en de bruikbare LoD2.2-dakvlakken plaatsen de lange schipnok rond NAP +26,15 m en de laterale goten rond NAP +18,6–19,0 m. De lage dienstruimten liggen rond NAP +15,2–15,4 m, met een lagere uitsprong rond NAP +13,7 m. De voet van de torenspits ligt rond NAP +33,60 m.
- **Geschat.** De AHN heeft stroken zonder meting op de steile leien torenkap. De hoogste bruikbare cel bereikt NAP +45,81 m. Het model gebruikt NAP +47,80 m voor de bovenkant van het leien dak, geschat aan de hand van de torenbreedte, meerdere schuine foto’s en het gemeten kapprofiel. De vier uitlopende schilden, hoogte van de knikken, vorm en ondiepte van galmgaten, uurwerknissen, waterlijsten, spitsboogvensters, steunberen en kleine dakkapellen zijn vereenvoudigd uit foto’s en waar mogelijk op BAG/AHN geplaatst. Het torenkruis, het fijne maaswerk en de losse elementen van de begraafplaats zijn weggelaten voor deze schaal.

## Bestanden en controle

Genereer met `node scripts/generate-sint-lambertuskerk-veghel-2.mjs` vanuit de landmarkrepo. De GLB is in meters met Y omhoog en node `building:kerk`. De STL op 1:1000 meet 39,71 × 16,84 × 37,32 mm. Het model bestaat uit één gesloten manifold (genus 0, 2748 driehoeken) met opgaande of verticale buitenvlakken boven de vlakke voet. De generator stopt zodra `downFaces` een neerwaarts vlak boven de vloer vindt.

Vergelijking uit noordoost, zuidoost, zuidwest en noordwest met de PDOK-weergave en schuine bronfoto’s controleerde de plaats van de toren, het driedelige silhouet van de torengevel, de gesloten leien spits, de doorlopende lange kap en de facetvorm van het koor met lage zijruimten. [Controlekaart](http://localhost:3000/kaart/51.59221/5.54138/200/1x1/0)

- [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0860100001101371) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Franciscusparochie](https://franciscusparochiemeierijstad.nl/algemeen/geschiedenis/h-lambertus-zijtaart/) · [Gemeentelijke monumentenlijst](https://repository.officiele-overheidspublicaties.nl/externebijlagen/exb-2018-50024/1/bijlage/exb-2018-50024.pdf#page=4) · [Bezoek Meierijstad](https://www.bezoekmeierijstad.nl/locaties-overzicht/1894170664/sint-lambertuskerk-zijtaart)
- [Schuine bronfoto’s op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Lambertuskerk_(Zijtaart))

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.59221/5.54138/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 2748 driehoeken zonder steungroepen.
