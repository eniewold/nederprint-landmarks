# Sint-Pancratiuskerk in Sloten, Amsterdam

De Sint-Pancratiuskerk aan de Sloterweg is in 1899–1901 gebouwd naar ontwerp van Jan Stuyt. De basiliek en bijbehorende pastorie zijn samen als rijksmonument 526706 aangewezen. Het model omvat de basiliek, zuidwestelijke toren, traptoren en het lagere koor met de aangrenzende nevenruimte. De pastorie en het tussenlid blijven zichtbaar als bestaand kaartgebouw.

## Maten, oriëntatie en bronnen

- De actieve BAG-omtrekken zijn `0363100012165936` voor schip en toren, `0363100012186706` voor het lagere priesterkoor en `0363100012186705` voor de lage nevenruimte. De afzonderlijke pastorie met tussenlid ligt in BAG `0363100012129984`. De modelvoet dekt 99,31% van de gezamenlijke kerkcontour. Van de modelvoet ligt 99,84% binnen die contour. De vereenvoudigde aansluiting op de pastorie overlapt circa 0,09 m².
- De RD-oorsprong ligt op (114980, 483921). De lokale +X-as volgt de hoofdnok van de toren naar het noordoostelijke koor (+43,949889° vanaf RD-X). De achttien AHN-DTM-monsters rondom de gevels liggen tussen NAP −1,506 en −0,557 m, met een mediaan NAP −0,8485 m. De modelvoet ligt op NAP −1,60 m (`groundOffsetMetres: -0.75`) om ook de lagere koorzijde aan te laten sluiten.
- AHN-DSM en 3D BAG plaatsen de schipnok rond NAP +16,59 m, de koornok rond NAP +14,36 m en de bovenzijde van de traptorenkap rond NAP +14,7–14,9 m. De kleinere nevenruimte naast het koor volgt twee gemeten lage dakvlakken. Het model geeft beide zijbeuken een eigen, flauwer hellend dak.
- **Geschat.** De AHN heeft gaten op de hoge leien spits en meet pieken rond NAP +32,53 m en +36,46 m bij het smalle bovendeel. Het punt van de gemodelleerde kap eindigt op NAP +35,76 m, geschat uit de gemeten vorm en de schuine foto’s. Gevelreliëf, gekoppelde galmgaten, de kloknis, lichtbeukvensters, ronde zijbeukvensters, zes dakkapellen, beeldenconsole en het nokopzetstuk volgen foto’s en de omschrijving van het rijksmonument. De open lantaarnhelm en het beeld zijn vereenvoudigd tot gesloten, ondersteunde vormen. Het torenkruis met weerhaan, fijn maaswerk en het losse hek blijven buiten het model.

## Bestanden en controle

Genereer met `node scripts/generate-pancratiuskerk-amsterdam.mjs` vanuit de landmarkrepo. De GLB is in meters met Y omhoog en node `building:kerk`. De STL op 1:1000 meet 40,08 × 16,64 × 37,36 mm. Het geheel is één gesloten manifold (genus 0, 3768 driehoeken). De generator stopt zodra `downFaces` een neerwaarts vlak boven de vlakke voet vindt.

De vergelijking uit noordoost, zuidoost, zuidwest en noordwest met de PDOK-weergave en bronbeelden controleerde de achtzijdige spits met lantaarnhelm, de lagere trapspits, de vijf traveeën met zijbeuken, de doorlopende nok en het lagere priesterkoor. [Controlekaart](http://localhost:3000/kaart/52.34176/4.79995/200/1x1/0)

- [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG hoofdgebouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165936) · [3D BAG koor](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012186706) · [3D BAG nevenruimte](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012186705)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/526706) · [Geschiedenis en schuine luchtfoto Sloten-Oud Osdorp](https://slotenoudosdorp.nl/de-sint-pancratiuskerk-in-het-dorp-sloten/) · [Torenrestauratie](https://slotenoudosdorp.nl/toren-slotense-pancratiuskerk-prachtig-hersteld/) · [Schuine straatfoto’s op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Pancratiuskerk_(Sloten))

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.34176/4.79995/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 100 × 100 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume van 3768 driehoeken zonder steungroepen. De brug in de ruimere uitsnede van 200 × 200 mm genereert eigen steun en ligt buiten de gecontroleerde uitsnede.
