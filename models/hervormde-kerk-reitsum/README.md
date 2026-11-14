# Hervormde kerk (Reitsum)

Protestantse kerk (PKN-tsjerke) aan de Flieterpen in Reitsum (rijksmonument 15640), een driezijdig gesloten zaalkerk uit 1738 op een terp. In 1874 kreeg de westgevel een houten geveltoren, in 1881 kwam er een aanbouw aan de noordkant. Kerk, aanbouw en portaal zijn samen één BAG-pand. Ligging en hoofdvorm komen uit de BAG, de 3D BAG (LoD2.2), het AHN en de luchtfoto:

- maaiveld circa NAP +3,9 m (AHN-DTM 4,0 tot 4,3 langs de west-, zuid- en noordkant, 3,8 aan de oostkant);
- schip: goot NAP +8,23 m, nok NAP +13,3 m, dakhelling 54° (AHN 1,3 per m, 3D BAG 52°);
- aanbouw: nok NAP +13,3 m (even hoog als de nok van het schip), goten circa NAP +9,0 m;
- geveltoren: lijst op NAP +15,05 m, top van de spits NAP +18,25 m.

- Oorsprong RD 188507,0 / 592906,5 op de as van het schip. De X-as wijst naar het oosten langs de nok (`xAxis` [0,995312, 0,096714], 5,55° vanaf oost). Die richting komt uit de BAG-gevels en de nok in het AHN. De voet ligt 0,6 m onder het modelmaaiveld en `groundOffsetMetres` is -0,3. De `groundSamplePoints` liggen 0,6 tot 1 m buiten beide langsgevels, de oostsluiting, de aanbouw, het portaal en de westgevel.
- Afwijking van de BAG: de BAG legt de noordgevel van het schip op 3,16 m van de as en de aanbouw tot 10,15 m. Het AHN-DSM (nokken, dakvlakken en dakranden) en de luchtfoto leggen het schip en de aanbouw circa 0,8 m verder naar het noorden, en de aanbouw circa 0,4 m verder naar het westen. Het model volgt de metingen: het schip is 7,45 m breed met de nok in het midden.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 17,3 × 7,45 m onder een zadeldak van 54°;
  - driezijdige oostsluiting (oostzijde 2,4 m, schuine zijden onder 45°) met schilden vanuit het eind van de nok;
  - bakgoten op een kraag van 47° langs het schip, de sluiting en de aanbouw;
  - westgevel met een opstaande rand van 0,4 m, vlak onder de lantaarn, en schouderstukken op de hoeken;
  - houten geveltoren: lantaarn van 2,2 × 2,2 m op de nok direct achter de westgevel, een lijst met een onderkant van 45°, en een achtkante spits met vier hoekschilden;
  - aanbouw van 7,4 × 6,9 m onder een schilddak met een schild naar het noorden; de nok sluit op de nok van het schip aan;
  - laag portaal met lessenaarsdak in de hoek tussen de westgevel en de aanbouw.
- Gevelreliëf als blinde nissen van 0,2 tot 0,35 m diep, met een spitse top van 50° of een plafond van 45°:
  - westgevel: twee grote spitsboogvensters, de deur en een halfrond venster in de top;
  - zuidgevel: twee smalle en twee bredere spitsboogvensters;
  - noordgevel van het schip: één venster tussen de aanbouw en de sluiting;
  - oostsluiting: een venster in elke zijde;
  - aanbouw: in de westgevel een groot venster en een deur, in de oostgevel een hoog venster bij het schip en twee hogere vensters, in de noordgevel twee vensters;
  - portaal: de deur in de westgevel;
  - lantaarn: galmgaten op alle vier zijden, wijzerplaten op de west-, zuid- en noordzijde.

Geschat met foto's en aannames:

- de hoogte van de spits (1,4 maal de breedte van de lantaarn, van een RCE-foto uit het noordwesten);
- de maten van de lantaarn, de lijst en de wijzerplaten;
- de maten en de plaats van de vensters en deuren (RCE-foto's en foto's op Commons van het zuidwesten, zuiden, zuidoosten, noordwesten en noordoosten);
- de vensters in de noordgevel van de aanbouw; daar is geen foto van;
- de diepte van het portaal (1 m, uit het AHN; op oude foto's lijkt het dieper);
- de schouderstukken en de opstaande rand van de westgevel.

Weggelaten:

- de windvaan en de makelaar op de spits;
- de lisenen tussen de vensters (0,1 m uit de gevel);
- de muurankers;
- de klossen onder de goten;
- de grafstenen en het hek.

Die zijn alle kleiner dan 0,9 m of vlak. Ook weggelaten is het lage platte bouwsel met daklichten ten noorden van het portaal op de luchtfoto: het staat niet in de BAG en niet in het AHN.

- Printbestanden: `hervormde-kerk-reitsum-1-100.stl` en `hervormde-kerk-reitsum-1-1000.stl`.
- BAG-pand: 1722100000002689 (kerk, aanbouw en portaal in één pand).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan;
  - het PDOK-maaiveld ligt binnen de muren 0,40 tot 1,01 m boven de voet (mediaan 0,73).
- [Controle op de kaart](http://localhost:3000/kaart/53.32158/5.89003/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Hervormde_kerk_(Reitsum)) en [Wikidata](https://www.wikidata.org/wiki/Q1845432);
  - [Rijksmonumentenregister 15640](https://monumentenregister.cultureelerfgoed.nl/monumenten/15640);
  - foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Reitsum), waaronder de RCE-opnamen van het zuidwesten, zuidoosten en noordwesten;
  - [OpenStreetMap](https://www.openstreetmap.org/way/302057720);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1722100000002689);
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
