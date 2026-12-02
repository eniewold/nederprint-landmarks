# Dorpskerk in Amstelveen

De Dorpskerk aan Dorpsstraat 36 is een gemeentelijk monument. Het huidige schip werd in 1866 gebouwd, de dwarsarmen kwamen er in 1925 bij en de huidige westtoren dateert van 1928. Het gebouw is sinds 2013 herbestemd. De vorm van de huidige buitenkant is gecontroleerd aan de hand van de actuele BAG, het AHN, de luchtfoto en foto's van na de herbestemming.

## Maten, oriëntatie en bronnen

- De actieve BAG-omtrek van pand `0362100001056666` bevat schip, aangesloten westtoren, dwarsschip, koor en de lagere aansluitende bouwdelen. De modelvoet dekt 99,77% van het BAG-oppervlak. Van de modelvoet ligt 99,26% binnen de BAG-omtrek.
- De RD-oorsprong ligt op (118168, 479525). De lokale +X-as volgt de hoofdnok van de westtoren naar het driezijdige oostkoor (−5,597114° vanaf RD-X). De twintig geldige AHN-DTM-monsters rondom de gevels liggen tussen NAP +0,002 en +0,757 m, met een mediaan NAP +0,188 m. Het plein aan de westzijde ligt hoger dan het terrein rond het oostkoor. De modelvoet ligt op NAP −0,12 m (`groundOffsetMetres: -0.31`).
- AHN-DSM en 3D BAG plaatsen de hoofdnokken rond NAP +12,8–13,1 m en de dwarsnok rond NAP +12,9 m. De lage dakvorm met driezijdige sluiting achter het dwarsschip volgt het gemeten profiel tot circa NAP +8 m.
- **Geschat.** De AHN heeft gaten op het leien torendak en meet tot NAP +27,14 m. Het dakpunt is uit het profiel en schuine foto's geschat op NAP +27,35 m. De vierzijdige uurwerkband, slanke galmgleuven, het rondboogportaal, steunberen, transeptingangen en gevelvensters zijn uit foto's vereenvoudigd. De gevelindeling aan het koor en de secundaire ingangen is schematisch. Het ijzeren torenkruis, het fijne maaswerk en kleurverschillen in metselwerk en kozijnen zijn weggelaten.

## Bestanden en controle

Genereer met `node scripts/generate-dorpskerk-amstelveen.mjs` vanuit de landmarkrepo. De GLB is in meters met Y omhoog en node `building:kerk`. De STL op 1:1000 meet 33,87 × 21,63 × 27,47 mm. Het geheel is één gesloten manifold (genus 0, 1698 driehoeken). De generator stopt zodra `downFaces` een neerwaarts vlak boven de vlakke voet vindt.

De vergelijking uit noordoost, zuidoost, zuidwest en noordwest met de PDOK-weergave en bronbeelden controleerde de westtoren met tentkap en galmgleuven, de drie traveeën van het schip, de twee hoge transeptarmen en het lagere koor. [Controlekaart](http://localhost:3000/kaart/52.30247/4.84719/200/1x1/0)

- [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0362100001056666) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Redengevende omschrijving gemeente Amstelveen](https://amstelveen.bestuurlijkeinformatie.nl/Document/View/eeca060e-a4fb-4706-8fab-73abf781e70d#page=5) · [Kerkenvisie Amstelveen](https://www.urbanusparochienes.nl/pdf/Kerkenvisie-Amstelveen.pdf#page=41) · [Monumentenroute](https://jacobdegraeflaan.nl/downloads/files/Rondje_kerken_Amstelveen.pdf#page=6)
- [Actuele foto's Oneindig Noord-Holland](https://onh.nl/verhaal/in-de-amstelveense-dorpskerk-worden-nu-gaatjes-gevuld) · [Gevelbeelden Amstelveenweb](https://www.amstelveenweb.com/fotodisp&fotodisp=4104) · [Schuine torenfoto op Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dorpskerk_Nieuwer_Amstel.JPG)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.30247/4.84719/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1698 driehoeken zonder steungroepen. De kerk na herbestemming blijft op de actuele BAG-contour.
