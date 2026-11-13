# De Nijhúzumer Tsjerke (Nijhuizum)

Klein hervormd kerkje aan Nijhuizum 7 (Súdwest-Fryslân), op een lage terp met kerkhof. Het bouwjaar is onbekend: de luidklok van Ciprianus Crans is van 1729, en dat jaar staat ook in de BAG. Het gebouw was oorspronkelijk katholiek en ging in 1789 over naar de hervormden (Reliwiki). Het is een bakstenen zaal onder een pannen zadeldak met een schild op het oosten en een eenvoudige topgevel op het westen. Op die topgevel staat een vierkante, rood geschilderde houten dakruiter met een witte kroonlijst en een vierzijdige spits. BAG, 3D BAG (LoD2.2) en AHN bepalen ligging en hoofdvorm:

| Onderdeel | Hoogte |
| --- | --- |
| maaiveld | circa NAP +0,70 m (AHN-DTM 0,6 tot 0,77 langs de muren) |
| goot | NAP +4,40 m |
| nok | NAP +8,15 m (dakhelling 50°) |
| kroonlijst van de dakruiter | NAP +9,40 m |
| top van de spits | NAP +12,1 m |

- Oorsprong RD 161556,010 / 554682,658 in het midden van de BAG-contour. De X-as wijst naar het oosten langs de nok (`xAxis` [0,98168, -0,19056], -10,99° vanaf oost, uit de BAG-langsgevels). De voet ligt 0,3 m onder maaiveld. De `groundSamplePoints` liggen 0,8 tot 0,9 m buiten beide langsgevels en de kopse kanten.
- Onderdelen (één gesloten solid, `building:kerk`):
  - zaal van 12,1 × 6,22 m onder een zadeldak, met een schild van dezelfde helling op het oosten;
  - topgevel op het westen, 0,6 m dik en 0,2 m boven het dakvlak;
  - witte bakgoot langs beide langsgevels en het schild, op een kraag van 47°;
  - dakruiter van 1,65 m in het vierkant net achter de topgevel: kast tot 1,9 m boven het dak, kroonlijst van 0,3 m op een kraag van 53°, en een vierzijdige spits met uitgezwenkte voet.
- Gevelreliëf als blinde nissen (rondbogen als spitse top van 50°, rechte bovenkanten lopen 50° naar achteren af):
  - zuidgevel: een rechthoekig venster bij de westgevel en drie rondboogvensters van 1,0 m;
  - noordgevel: één rondboogvenster in de oostelijke helft;
  - westgevel: de dubbele deur in het midden;
  - dakruiter: twee galmgaten in elke zijde;
  - oostgevel: blind.

Geschat met foto's en aannames:

- de maten van de dakruiter, de kroonlijst en de spits. Die komen uit de verhoudingen op foto's uit 1969 tot 2018 en uit het AHN-DSM (kroonlijst NAP +9,2 tot 9,4 aan de rand, maximum 12,1);
- de plaats en maten van vensters, deur en galmgaten (foto's van Reliwiki en Commons);
- de dikte van de topgevel en hoeveel die boven het dak uitsteekt.

De rondbogen zijn als spitse nissen van 50° gemodelleerd. De BAG-contour is een licht scheve vierhoek; het model gebruikt een rechthoek met dezelfde lengte en breedte.

Weggelaten:

- de bol en de windwijzer op de spits;
- de pinnen en het kruis op het schild en de ontluchtingspijpjes op het dak;
- de muurankers in de topgevel;
- de witte kozijnen en de deuromlijsting als apart reliëf;
- het hek, de haag en de grafstenen.

- Printbestanden: `de-nijhuzumer-tsjerke-nijhuizum-1-100.stl` en `de-nijhuzumer-tsjerke-nijhuizum-1-1000.stl`.
- BAG-pand: 0104100000132032 (geen rijksmonument).
- Controle:
  - een 1:1000-export met overhangsteun van 45° vult niets bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan;
  - het PDOK-maaiveld ligt binnen de muren 0,34 tot 0,55 m boven de voet (mediaan 0,43).
- [Controle op de kaart](http://localhost:3000/kaart/52.97910/5.48481/200/1x1/0).
- Bronnen:
  - [Reliwiki](https://reliwiki.nl/index.php/Nijhuizum,_Nijhuizum_7_-_Nijh%C3%BAzumer_Tsjerke);
  - foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Kerk,_Nijhuizum) en [OpenStreetMap](https://www.openstreetmap.org/way/293111975);
  - de [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0104100000132032), het AHN (PDOK WCS) en de PDOK-luchtfoto.
