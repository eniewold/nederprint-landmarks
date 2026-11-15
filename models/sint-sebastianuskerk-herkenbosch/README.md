# Sint-Sebastianuskerk (Herkenbosch)

Rooms-katholieke kerk aan het Kerkplein in Herkenbosch (gemeente Roerdalen). Het vroeggotische koor in mergel met een vijfzijdige sluiting is rijksmonument 28550. Het schip werd vergroot door Johannes Kayser (1886-1889) en Caspar Franssen (1924). Na de verwoesting in februari 1945 bouwden Harry Koene en Frits Peutz het in 1948-1949 opnieuw op als bakstenen hallenkerk met een westwerk. In 1994 kreeg de toren een nieuwe spits van 17 m.

## Bestanden

- `sint-sebastianuskerk-herkenbosch.glb`: één node `building:kerk`, in meters met Y omhoog.
- `sint-sebastianuskerk-herkenbosch.json`: catalogusitem.
- `sint-sebastianuskerk-herkenbosch-1-100.stl` en `sint-sebastianuskerk-herkenbosch-1-1000.stl`: losse printbestanden in mm, Z omhoog.
- Generator: `scripts/generate-sint-sebastianuskerk-herkenbosch.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt in het middenschip op RD 202300 / 351754. De X-as loopt langs de kerkas op 13,3 graden van oost, dus naar het koor. De nokken in het AHN en de BAG-langsgevels liggen over 11 m recht op deze as. Model-z 0 ligt op NAP +30,4, het maaiveld van het Kerkplein en de straat. De tuin ten oosten van de kerk ligt op +31,3 tot +31,6. `groundSamplePoints` heeft tien punten rondom en `groundOffsetMetres` staat op -0,2.

## Onderdelen

- **Middenschip:** zadeldak met de nok op NAP +48,0 en een helling van 53,7 graden. De goten liggen op +41,1. In het oosten staat een bakstenen topgevel boven het koordak, met een schoorsteen.
- **Zijbeuken:** vier traveeën aan elke kant. Elke travee heeft een dwars zadeldak (goot +41,2, nok +43,75) dat aan de buitenmuur afgewolfd is. De buitenmuren springen per travee terug, zoals in de BAG.
- **Westwerk:**
  - een toren van 10 x 10 m tot +55,5, met een borstwering rond een plat dak;
  - een achtzijdige spits met een knik, van 3,7 m uit het hart naar 1,2 m op +65,2 en dan tot +72,3, met een bol tot +73,4;
  - twee vleugels met een zadeldak dwars op de as (goot +45,1, nok +49,0), topgevels aan de buitenzijden en schuin afgesneden westhoeken;
  - een portiek met een laag schilddak en een nis voor de zuilengang, en trappen in twee treden.
- **Koor:** zadeldak met de nok op +46,25 en goten op +41,0, met een topgevel aan het oosteinde. Daarachter ligt de vijfzijdige sluiting met een lager schilddak (goot +39,4). Op de hoeken staan steunberen en op beide koorschilden een dakkapel.
- **Aanbouwen:**
  - twee veelhoekige kapellen met een steil schilddakje (goot +36,4) tegen de oostmuren van de derde en vierde noordtravee;
  - een lage aanbouw met lessenaarsdak aan de noordkant;
  - een sacristie met zadeldak (nok +36,3) ten zuiden van het koor;
  - een platte berging uit 2013 (+32,0) tegen de zuidgevel van de vierde travee.
- **Gevelreliëf:** de vensters zijn blinde nissen van 0,35 m, met een plafond dat onder 45 graden de muur in loopt:
  - hoge rondboogvensters in de zijbeuken;
  - drie vensters boven elkaar in de buitengevels van de vleugels;
  - het ronde venster boven de portiek;
  - spitsboogvensters in het koor en de sluiting;
  - vensters en een deur in de sacristie.

## Geschat en weggelaten

- **Geschat:**
  - het spitsprofiel boven 65 m, de maat van de bol en de positie van de schoorsteen, uit het AHN op 0,5 m en foto's;
  - de plattegronden van de kapellen, uit het AHN, de BAG-boog en een foto van het noordoosten;
  - de venstermaten en -hoogtes, uit foto's;
  - de dakkapellen, uit bulten in het AHN.
- **Weggelaten:**
  - het kruis met de haan op de spits, de zuilen van de portiek, de wijzerplaten, de spleetvensters, de rondboogfriezen en de kleine kapelvensters: allemaal kleiner dan 0,9 m of plat;
  - de open luifel ten westen van de lage noordaanbouw, die geen deel van het pand is.

## Controle

- Eén gesloten solid met genus 0.
- Printbaar op 1:1000 zonder steun: de volumetoename door `supportedSolid` bij 45 graden blijft onder 3 %.
- In de 1:1000-export vervangt het model BAG-pand 1669100000214716. Het vervangt ook de berging 1669100000243915, waarvan de PDOK-reconstructie punten van de kerkmuur meenam en tot circa 12 m hoog stond.

## Bronnen

- [Wikipedia: Sint-Sebastianuskerk (Herkenbosch)](https://nl.wikipedia.org/wiki/Sint-Sebastianuskerk_(Herkenbosch))
- [Rijksmonumentenregister 28550](https://monumentenregister.cultureelerfgoed.nl/monumenten/28550)
- [Wikimedia Commons: St. Sebastianuskerk Herkenbosch](https://commons.wikimedia.org/wiki/Category:St._Sebastianuskerk_Herkenbosch), waaronder RCE-foto's uit 1992 van alle kanten
- [OpenStreetMap way 286863186](https://www.openstreetmap.org/way/286863186) en [Wikidata Q14855672](https://www.wikidata.org/wiki/Q14855672)
- PDOK BAG-WFS, [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1669100000214716), AHN-WCS (dsm_05m, dtm_05m) en de PDOK-luchtfoto
- [Controle op de kaart](http://localhost:3000/kaart/51.15327/6.06326/200/1x1/0)
