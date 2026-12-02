# Voormalige Evangelisch-Lutherse Kerk (Den Helder)

Het model toont het gebouw aan de Wezenstraat 68 dat in de taakinventaris
staat als De Deur Den Helder. De neogotische kerk is in 1913–1914 gebouwd
naar ontwerp van Johannes Pelser en staat geregistreerd als gemeentelijk
monument WN052. Evangeliegemeente De Deur heeft de kerk tijdelijk gebruikt
en vermeldt tegenwoordig Pastoor Koopmanweg 18 als dienstlocatie. De recente
verkoopdocumentatie toont de kerk, de kosterswoning en de voormalige
kerkraadkamers aan de Wezenstraat. Het model volgt het aanwezige exterieur
op de foto's en de luchtfoto.

## Ligging en maatvoering

- Het model vervangt uitsluitend BAG-pand `0400100000028524`. Daarbinnen
  vallen de kerkzaal, zijtoren, kerkraadkamers en aangebouwde kosterswoning.
  De aangrenzende voormalige pastorie heeft een eigen BAG-pand
  `0400100000028525`.
- De RD-oorsprong is `[113138, 552514]` en de lokale X-as loopt met de
  lengtekap naar de Wezenstraat. Het model dekt 386,27 m² van 386,57 m²
  BAG-grondvlak (99,92%). Het modelgrondvlak is 389,90 m² door kleine
  uitkragingen en de gemodelleerde dorpel en gevelpijlers.
- De modelvoet ligt op NAP +0,36 m, de afgeronde mediaan van tien geldige
  AHN-DTM-monsters langs de straat en aan de randen van het erf. De
  catalogus gebruikt een hoogtecorrectie van 0 m.
- De nok van de kerkzaal ligt op ongeveer +15,11 m NAP. De voorste
  kosterswoning heeft een nok rond +6,3 m NAP. De twee hogere, platte
  dakdelen achteraan liggen rond +7,3 en +8,8 m NAP en het lage tussenstuk
  rond +3,4 m NAP.
- De torenkap bereikt lokaal `[6.51, -8.47]` en circa +21,02 m NAP.
  De hoogste DSM-treffer op de smalle kap is +20,43 m NAP en de
  3DBAG-nok ligt op +21,17 m NAP. De gemodelleerde hoogte is een
  benadering op basis van beide bronnen en de straatfoto’s.

## Model en afdruk

De kerkzaal, zijuitbouw, kosterswoning en achterbouw zijn uit afzonderlijke
dakvlakken en wandvolumes opgebouwd. Aan de Wezenstraat zijn de twee
boogportalen en gevelpijlers, de getrapte top en het ronde roosvenster
opgenomen. De roos is als ondiep reliëf met acht lobben en een ronde kern
uitgevoerd. De zijtoren is herkenbaar aan de vier galmnissen per gevel en
de steile kap. De positie en maat van de boogdetails, het roosvenster,
gevelbekroningen, schoorsteen en vensters zijn uit de gevelbeelden geschat.
Voor de grotendeels ingesloten achterkanten geven BAG, AHN en de luchtfoto
de bouwvolumes en dakvlakken. Het reliëf van de vensters daar is benaderd.
Het lage voorhek, afzonderlijke erfpijlers, fijn glas-in-lood, de metalen
windwijzer en kleinere ornamentele details zijn weggelaten op printschaal.

De STL meet op 1:1000 25,74 × 19,27 × 20,66 mm en bevat één gesloten
lichaam met 4.262 driehoeken. De generator controleert op één verbonden
volume en neerwaartse vlakken die steun vragen. Het GLB gebruikt meters en
de node `building:kerk-en-kosterswoning`.

[Controleer op de kaart](http://localhost:3000/kaart/52.95802/4.76423/200/1x1/0)
of aan de Wezenstraat het roosvenster boven de dubbele entree staat, met
de toren links en de lagere kosterswoning rechts.

## Bronnen

- [Gemeente Den Helder, Kerkenpaspoort Evangelisch Lutherse Kerk](https://www.denhelder.nl/dsresource?objectid=f4e40c13-f4fb-4e40-accd-270c8ec45071&type=pdf#page=45)
- [Kerkgeschiedenis Den Helder, historie en voorgevel](https://www.kerkgeschiedenisdenhelder.nl/lutherse-kerk)
- [De Deur Den Helder, actuele locatie](https://www.dedeurdenhelder.nl/contact)
- [Verkoopdocumentatie Wezenstraat 68, voorgevel en kosterswoning](https://www.funda.nl/detail/koop/den-helder/huis-wezenstraat-68/43305120/)
- [Schuin luchtbeeld Wezenstraat 68](https://www.oozo.nl/bedrijfspanden/den-helder/stad-binnen-de-linie-oost/centrum/381/maatschappelijk-vastgoed-wezenstraat-68-den-helder)
- [BAG van PDOK](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0400100000028524)
- [AHN-DTM en -DSM, 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/rd/113138/552514/1:1000/1x1/0?size=100) toont het model op het juiste BAG-pand. De preview van 100 × 100 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
