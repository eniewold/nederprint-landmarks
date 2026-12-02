# De Herboren Toren (Burgerbrug)

De voormalige hervormde kerk aan Burgerweg 62A is tegenwoordig een cultureel
centrum van Stichting Zijper Kerken. De beheerder en de architectuurbeschrijving
in DBNL dateren de huidige zaalkerk in 1850. De beschrijving bij rijksmonument
41934 noemt 1830. De beheerder vermeldt dat bij de restauratie in 1984 de houten
toren is rechtgezet en opnieuw een haan kreeg.

## Ligging en maatvoering

- Het model vervangt uitsluitend BAG-pand `0476100000008742`. Het losse gebouw
  ten zuidoosten heeft sinds 2024 een eigen BAG-contour
  (`0441100000573300`). De erfpoort en overige vrijstaande erfelementen vallen
  buiten het kerkmodel.
- RD-oorsprong `[108791, 529093]`. De lokale X-as volgt de lengteas naar de
  voorgevel en de houten dakruiter toe. De kerk meet in de BAG circa 19,50 bij
  11,13 m. Het model dekt 216,94 van 216,95 m² BAG-grondvlak. Uitstekende
  pilasters en de entreetrede brengen het modelgrondvlak op 219,80 m².
- Referentiepeil −0,57 m NAP uit de mediaan van vijftien AHN-DTM-monsters
  vlak buiten de gevels. De plaatsingscorrectie is 0 m. De monsters lopen
  tussen −0,72 en −0,12 m NAP door het hoogteverschil tussen straat en veld.
- De dakvlakken volgen de BAG en de hoogteprofielen. De nok komt op circa
  11,85 m NAP en de lange goten liggen omstreeks 4,88 en 5,22 m NAP. De
  3DBAG-reconstructie bevat bij de voorgevel een laag, deels weergegeven
  torenvolume. De dakruiter is aangevuld op basis van de luchtfoto, het
  AHN-DSM-profiel en schuine foto’s. Het hoogste nabijgelegen torenmonster
  is 21,53 m NAP bij lokaal [8,16, −0,09]. De modeltop ligt op dezelfde
  hoogte, gecentreerd op de dakruiter bij [8,29, −0,09].

## Model en afdruk

Het model bestaat uit de hoofdzaal onder twee dakvlakken, het portaal met
pilasters en kroonlijst, de rondboogvensters en lisenen, het kleine eindvolume
op de achtergevel en een houten dakruiter met uurwerkgeleding, galmgaten,
kroonlijsten, omloop en spits. De verhoudingen van de geledingen, de breedte
en precieze positie van de spits, de omloop en de maten van het portaal,
de vensters, de pilasters en het achterste eindvolume zijn geschat uit de
luchtfoto en de gevelbeelden. De balustrade, uurwerken en galmgaten zijn als
reliëf uitgevoerd. De top is afgestompt en de dunne windwijzer, roeden en
wijzers zijn weggelaten voor schaal 1:1000.

De STL meet 20,32 × 11,41 × 22,10 mm en bevat één gesloten lichaam met 1.764
driehoeken. De generator controleert op één verbonden volume en op
neerwaartse vlakken die steun vragen. Het GLB gebruikt meters en de node
`building:kerk`.

[Controleer op de kaart](http://localhost:3000/kaart/52.74721/4.70287/200/1x1/0)
of de houten dakruiter boven de voorgevel aan de Burgerweg staat en hoe de
twee geledingen, omloop en spits aansluiten op het langgerekte zadeldak.

## Bronnen

- [De Herboren Toren, gebouwgeschiedenis en restauratie](https://www.herborentoren.nl/over/)
- [Monumentenregister via Monumenten.nl, rijksmonument 41934](https://www.monumenten.nl/monument/41934)
- [DBNL, Monumenten in Nederland. Noord-Holland, Burgerbrug](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0043.php)
- [BAG van PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0476100000008742)
- [AHN-DTM en -DSM, 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Wikimedia Commons, gevel- en archieffoto’s van de kerk](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Burgerbrug))

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.74721/4.70287/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
