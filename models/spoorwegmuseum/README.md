# Het Spoorwegmuseum (Utrecht)

Het Maliebaanstation ligt aan de pleinzijde van het spoor. Een lange perronkap met
een verhoogde lichtstrook loopt achter het station door. Daartegenover ligt de
museumhal. Bij de koppen van de hal staan de draaischijf met de woning en het
seinhuis aan de kant van de watertoren.

## Bestanden en plaatsing

Genereer vanuit de modellenrepo met `node scripts/generate-spoorwegmuseum.mjs`.
Met `--components` rapporteert de generator ook de losse volumes per onderdeel.

| Bestand | Inhoud |
| --- | --- |
| `spoorwegmuseum.glb` | Kaartmodel in meters met zeven benoemde building-nodes, glTF Y omhoog |
| `spoorwegmuseum.json` | Plaatsing, acht BAG-vervangingen, maten, bronnen en printbestanden |
| `spoorwegmuseum-1-1000.stl` | Station, perronkap, hal, draaischijf, woning en waaiergebouw (245,4 × 173,4 × 16,6 mm) |
| `spoorwegmuseum-emplacement-1-1000.stl` | Dienstgebouwen, seinhuis, eilandperron en materieel (249,0 × 97,9 × 11,0 mm) |

Beide STL's gebruiken dezelfde lokale assen en hetzelfde nulpunt. De volledige
scène is 314 m lang. De verdeling over twee printbedden houdt gebouwen en
rijtuigen heel. De onderkant ligt in de GLB op −0,50 m, in de STL's op z = 0.
Los geprint zijn de gebouwen en de spoorbedden afzonderlijke stukken. Bij een
kaartexport verbindt het terrein ze.

RD (137483,05, 455450,11) is het gezamenlijke zwaartepunt van de oorspronkelijke
twee hoofdpanden, NAP circa +2,9 m. De lokale u-as loopt 67° tegen de klok in
vanaf RD-oost langs de hal naar het noordnoordoosten. De v-as loopt naar het
westnoordwesten. De vier oorspronkelijke meetpunten rond de hal blijven behouden.

| BAG-pand | Onderdeel |
| --- | --- |
| 0344100000028153 | Maliebaanstation |
| 0344100000128112 | Grote hal |
| 0344100000139683 | Woning bij de draaischijf |
| 0344100000016317 | Waaiergebouw aan de oostrand |
| 0344100000131710 | Samengesteld gebouw met drie dakhoogtes ten noorden van het station |
| 0344100000101995, 0344100000109056, 0344100000041469 | Drie kleinere gebouwen naast de noordvleugel |

De [watertoren](../watertoren-utrecht-het-spoorwegmuseum/README.md) met
onderbouw (0344100000126836) is een eigen landmark. Het seinhuis en de open
kappen zijn op luchtfoto en AHN ingemeten en vervangen geen apart BAG-pand.

## Gebouw en emplacement

### Maliebaanstation

De twee vleugels hebben zadeldaken met de nok op +8,82 m en de goot op
+6,78 m. Het schilddak van het hoofdgebouw loopt van de goot op +13,25 m tot
de nok op +16,05 m. De twee naar het plein gerichte topgevels hebben eigen
zadeldaken met de nok op +14,74 m. In de gevel zitten rondboognissen op twee
niveaus, ronde bovenlichten, pilasters en een schuine kroonlijst. De drie
ingangen liggen achter de luifel van 11,5 m breed met vier kolommen en het
ronde uurwerk. De eerste perronkap loopt van u = −7,8 tot 122,4 m. De kap is
6,51 m hoog en heeft een verhoogde lichtstrook tot +7,66 m. De bovenkanten van
de kolommen verbreden in twee richtingen zodat de doorgangen open blijven.

### Museumhal

Het hoofddak volgt twee vlakken uit het AHN-DSM. Aan de noordkant is
z = 10,384 − 0,0886 v − 0,0005 u en aan de zuidkant
z = 10,118 + 0,0881 v − 0,0005 u. De flauwe helling van circa 5° en de knikken
in de BAG-contour geven wisselende goothoogtes. De lichtstraat loopt circa
145 m over de nok tot +11,5 m. De drie vlakke opbouwen en twee dakdozen reiken
tot respectievelijk +10,1 en +11,6 m. Langs de gevels wisselen terugliggende
panelen en hoge deuren elkaar af. De spoorkap steekt aan de noordoostkop
ruim 33 m buiten de BAG-contour uit en volgt het noordelijke dakvlak.

### Buiten

- Een ring met een draaibrug en cabine vormt de draaischijf aan de zuidkant.
  De naastgelegen woning staat schuin op de as van het emplacement.
- Het seinhuis heeft een smallere voet, uitkragende bedieningsruimte met
  vensterbanden, een zadeldak en een trap met dicht traplichaam. De nok ligt
  op +8,68 m. De dienstgebouwen volgen de afzonderlijke BAG-contouren.
- Het gebouw aan de oostkant heeft een gebogen, lager front met nissen en een
  schuine ligger over het dak. Het eilandperron en zes spoorbedden volgen het
  patroon uit de luchtfoto. Twee locomotieven en dertien rijtuigen met bolle
  daken en verdiepte ramen geven de opstelling op het museumterrein weer.

## Schattingen en weggelaten onderdelen

De posities van de opgestelde treinen zijn een momentopname en afgerond voor
de print. De materieeltypen, traveematen, achtergevels, kolomverdeling,
trap, bovenlichten en cabine zijn interpretaties. De zonnepanelen zijn
samengevoegd tot stroken aan weerszijden van de lichtstraat. Losse profielen,
rails, spaken, bovenleiding, vlaggen, wijzers en belettering zijn te dun op
1:1000. Wisselende buitenopstellingen, kleine karren, speeltoestellen, de
kolenkraan met zijn fijne vakwerk en losse tuinhuisjes zijn weggelaten.
De omgeving, toegangswegen en doorgaande spoorbaan blijven kaartondergrond.

## Controle

De generator controleert gesloten volumes, de vlakke onderzijde, een
Float32-rondgang en overhang tot 45° zonder uitzondering voor de luifel.
Controle op 14 december 2026 met vier schuine Three.js-aanzichten, de
NederPrint-kaart, de plaatsingstest en een Bambu Studio-slice per STL
(laaghoogte 0,20 mm). Herhaalde generatie geeft identieke GLB, JSON en STL's.

## Bronnen

- PDOK [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&request=GetCapabilities), AHN DSM en DTM (0,5 m, eerder ook 0,25 m) en Actueel_orthoHR. Uitsnede EPSG:28992 van (137340, 455300) tot (137640, 455750).
- Wikimedia Commons, [stationsentree](https://commons.wikimedia.org/wiki/File:The_Spoorwegmuseum_(Railway_Museum)_main_building.jpg) en [voorgevel RCE 20212474](https://commons.wikimedia.org/wiki/File:Voorgevel_-_Utrecht_-_20212474_-_RCE.jpg).
- Spoorwegmuseum, [Werkterrein Utrecht Maliebaan](https://www.spoorwegmuseum.nl/ontdek/nu-in-het-museum/werkterrein-utrecht-maliebaan/) en [draaischijf](https://www.spoorwegmuseum.nl/ontdek/nu-in-het-museum/draaischijf/).
