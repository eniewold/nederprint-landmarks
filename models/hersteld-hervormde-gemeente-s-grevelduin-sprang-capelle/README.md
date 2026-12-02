# Hersteld Hervormde gemeente ’s Grevelduin in Sprang-Capelle

Kerk in de voormalige boerderij aan de Raadhuisstraat 116–116a. Het BAG dateert het pand op 1897. Roos en Ros verbouwde woonhuis en boerderij samen voor de kerkgemeente, die het gebouw in januari 2008 in gebruik nam. De kerkentree ligt aan de noordkant. Aan de Raadhuisstraat ligt de woongevel met gebogen schouders en kroonlijst. [Kerkgeschiedenis](https://hhgsprangcapelle.nl/het-kerkgebouw) · [Adres kerkgemeente](https://hhgsprangcapelle.nl/anbi) · [Heemkundevereniging](https://beheer.heemkundesprangcapelle.nl/beheer/2-afbeeldingen/5544-a05517)

## Modelbestanden

- `hersteld-hervormde-gemeente-s-grevelduin-sprang-capelle.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as volgt de lange nok naar de kerkentree op 91,55° vanaf RD-Oost. De RD-oorsprong ligt op (129466, 409331) op NAP +2,65 m.
- `hersteld-hervormde-gemeente-s-grevelduin-sprang-capelle.json` bevat de plaatsing, negen terreinmonsters rond de kerk en het ene te vervangen BAG-pand `0867100000005208`.
- `hersteld-hervormde-gemeente-s-grevelduin-sprang-capelle-1-1000.stl` is hetzelfde gesloten volume op 1:1000, met bodem op Z = 0 mm.

Genereer de bestanden vanuit deze repository met `node scripts/generate-hersteld-hervormde-gemeente-s-grevelduin-sprang-capelle.mjs`. De optie `--scale 2000` maakt een STL op 1:2000.

## Bronnen en keuzes

De voetafdruk komt uit BAG en de PDOK-luchtfoto. AHN en 3D BAG bepalen de helling van het hoofddak, het wolfeind boven de woongevel en de hoogten van de platte oostaanbouw. De nok ligt op NAP +12,51 m. AHN meet de top van de vierkante klokruiter op NAP +15,12 m. De twee schoorstenen en het verhoogde element op de aanbouw volgen zichtbare AHN-pieken. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0867100000005208) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

Uit foto's zijn het portaal, het ronde venster, de hoge rondboognissen langs de westmuur, de maatvoering van het vierkante klokhuis en zijn afgeschuinde dakrand geschat. Het woongevelprofiel en de plaatsing van de vensters volgen de heemkundefoto’s. De precieze maten van deuren en vensters in de oostaanbouw zijn geschat. Het fijne maaswerk, de wijzers en de kleine bekroning boven op de ruiter zijn weggelaten. [Schuine foto's van de kerkgemeente](https://hhgsprangcapelle.nl/het-kerkgebouw) · [Schuine foto Reformatorisch Dagblad](https://www.rd.nl/artikel/kandidaat-baan-bevestigd-in-hhg-sprang-capelle) · [Historische woongevel](https://beheer.heemkundesprangcapelle.nl/beheer/2-afbeeldingen/5544-a05517)

## Controle

Vier schuine modelaanzichten zijn vergeleken met de PDOK-gebouwtegel en referentiefoto's. De gesloten STL meet 35,01 × 15,38 × 12,97 mm op 1:1000, bestaat uit één volume met 1.242 driehoeken en heeft volgens de 45°-geometriecontrole geen ondervlakken die om steun vragen.

[Controlekaart](http://localhost:3000/kaart/51.67220/5.01807/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.67220/5.01807/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1242 driehoeken zonder steungroepen.
