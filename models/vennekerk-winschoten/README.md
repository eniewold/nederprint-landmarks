# Vennekerk (Winschoten)

Voormalige gereformeerde kerk aan de Venne 152 in Winschoten (gemeente Oldambt), in 1901 in gebruik genomen (architect J. van Lenning). In 1924 breidde Tjeerd Kuipers de kerk uit met een hoog dwarsschip. Sinds 2016 wordt het gebouw niet meer als kerk gebruikt; de bijgebouwen heten 'Irene'. Geen monumentstatus. De kerk en de bijgebouwen vormen samen één BAG-pand.

Hoogtes (NAP):
- maaiveld +2,6 m (AHN-DTM rondom 2,5 tot 2,7 m);
- schip: muren tot +10,3 m, waar het dakvlak de gevel snijdt, en nok +15,9 m (AHN 15,8 tot 15,9 m over de hele lengte; 3D BAG 15,83 tot 15,93 m);
- dwarsschip: nok +18,6 m (AHN 18,5 tot 18,6 m; 3D BAG 18,57 m), goten van de sleepdaken +8,1 m (west) en +9,0 m (oost);
- toren: klokverdieping tot +18,5 m, klokkenverdieping tot +23,3 m met een kroonlijst tot +23,6 m, spits tot +31,9 m (AHN 31,7 m), windvaan tot +33,4 m;
- platte aanbouwen: +8,2 m en +8,6 m achter het dwarsschip, bijgebouwen Irene +10,45 m (3D BAG), uitbouw aan de zuidkant van het schip +9,9 m.

- Oorsprong RD 265116,26 / 574428,99: de kruising van de nokken van het schip en het dwarsschip. De X-as wijst langs het schip naar de voorgevel aan de Venne (`xAxis` [0,895712, 0,444635], bearing 63,6°). Dat komt uit de BAG-gevels (26,4° vanaf oost gedraaid); de nokken in het AHN lopen daar evenwijdig aan. De toren staat dus naar +X. Het modelmaaiveld ligt op NAP +2,6 m en de voet 0,3 m daaronder.
- De twaalf `groundSamplePoints` liggen 0,5 tot 1 m buiten de voorgevel, beide langsgevels van het schip, de topgevels van het dwarsschip en de aanbouwen.
- Onderdelen (één gesloten solid, `building:kerk`):
  - het schip van 12 m breed (van de voorgevel tot de westgevel achter het dwarsschip) onder één zadeldak van 43° (0,94 per m), zonder overstek;
  - de voorgevel met een topgevel van 0,6 m dik die 0,3 m boven het dak uitsteekt, en hoekpilasters van 1,2 m met pinakels tot 9,8 m boven het maaiveld;
  - het torenrisaliet van 5,7 m breed, 2,25 m voor de gevel, met pilasters en pinakels op de voorhoeken; daarop de klokverdieping van 4,7 m breed met een kroonlijst, de klokkenverdieping van 2,9 bij 3,0 m met een kroonlijst, op elke zijde een frontonnetje, een ingesnoerde vierkante spitsvoet, een achtkante naaldspits en de windvaan als dunne naald;
  - het dwarsschip van 1924 (11,8 bij 28,4 m) onder een zadeldak van 47° (1,07 per m), met topgevels die 0,3 m boven het dak uitsteken. Het oost- en westdakvlak lopen als sleepdak door over lage zijbeuken van 3 en 4 m breed;
  - lisenen van 0,8 m langs de langsgevels van het schip (drie in het noorden, één in het zuiden, waar de BAG ze heeft);
  - een uitbouw van 1,3 m met plat dak aan de zuidkant van het schip;
  - de platte aanbouwen achter het dwarsschip, de bijgebouwen Irene en twee schoorstenen bij de westgevel van het schip.
- Gevelreliëf als blinde nissen van 0,3 m diep, met rondbogen waarvan de top onder 45° staat en plafonds die onder 45° de muur in lopen:
  - voorgevel: de deur en het grote venster in het risaliet, en een rondboogvenster aan elke kant;
  - toren: de wijzerplaat aan de voorkant en twee oculi opzij op de klokverdieping; galmgaten op de klokkenverdieping, één aan de voor- en achterkant en twee aan elke zijkant;
  - schip: rondboogvensters tussen de lisenen (vier in het noorden, twee in het zuiden en twee in de uitbouw);
  - dwarsschip: vijf hoge rondboogvensters in elke topgevel, de middelste het hoogst.

Geschat uit foto's en aannames:
- de maten van de toren: de breedte van het risaliet komt uit de BAG. De hoogtes en breedtes van de pilasters, de klokverdieping, de klokkenverdieping en de spitsvoet komen van een frontale foto vanaf de Venne, geschaald op de gevelbreedte van 12 m en getoetst aan de AHN-hoogtes. De diepte van de klokverdieping (2,9 m) volgt uit het AHN; het lage deel van het risaliet is even diep gezet;
- de vensters, deur en nissen: plaats en maat van foto's van de voorgevel en van de zuidkant. De vijf vensters in de noordgevel van het dwarsschip zijn gespiegeld van de zuidgevel, want er is geen foto van de noordkant;
- de vensters in de noordgevel van het schip staan tussen de lisenen uit de BAG;
- de schoorstenen: plaats en hoogte uit pieken in het AHN, doorsnede 0,9 tot 1,0 m.

Weggelaten:
- de witte lijsten en banden in de voorgevel, het puntige kapje boven de deur, de trapfries langs de topgevel, de klossen en bakgoten onder de dakvoet, de muurankers en de dakoverstekken (minder dan 0,9 m of minder dan 0,3 m reliëf);
- de vensters van de bijgebouwen Irene en de platte aanbouwen;
- de deuren in de zuidgevel van het dwarsschip;
- de lage schuurtjes en het hek rond de kerk (ander pand of geen gebouw).

- Printbestanden: `vennekerk-winschoten-1-100.stl` en `vennekerk-winschoten-1-1000.stl`.
- BAG-pand: 1895100000002559 (kerk, toren, dwarsschip en de bijgebouwen Irene).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult niets bij (volumeverhouding 1,0000), ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (77 tegen 78 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,35 tot 0,88 m boven de voet (mediaan 0,54).
- [Controle op de kaart](http://localhost:3000/kaart/53.14526/7.03293/200/1x1/0).
- Bronnen:
  - [Reliwiki](https://reliwiki.nl/index.php/Winschoten,_Venne_152_-_Vennekerk): bouwjaar, architecten, uitbreiding van 1924 en foto's van de voorgevel;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Vennekerk_Irene_(Winschoten)), vanaf de Venne en vanaf het parkeerterrein aan de zuidkant;
  - [Wikidata](https://www.wikidata.org/wiki/Q115182683) en [OpenStreetMap](https://www.openstreetmap.org/way/195003138);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000002559);
  - de BAG-WFS, het AHN (PDOK WCS) en de PDOK-luchtfoto.
