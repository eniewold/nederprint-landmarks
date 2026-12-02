# Boomkerk in Amsterdam

Neoromaanse kruisbasiliek uit 1911 aan Admiraal de Ruijterweg 406, gebouwd naar ontwerp van P.J. Bekkers. De Boomkerk is gewijd aan Franciscus van Assisi en is in gebruik bij de rooms-katholieke Parochie Emmaüs. Het rijksmonument heeft nummer 529085. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/529085) · [Parochie Emmaüs](https://www.rkamsterdamwest.nl/locaties/de-boom)

## Model

- `boomkerk-amsterdam.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as volgt het schip vanuit de voorgevel naar het koor op 54,26° vanaf RD-Oost. De RD-oorsprong ligt op (118481, 488510) en het referentiemaaiveld ligt op NAP +0,59 m.
- `boomkerk-amsterdam.json` bevat de plaatsing, veertien terreinmonsters rond de kerk en het te vervangen BAG-pand `0363100012119680`. Daaronder vallen de hoektoren, vieringtoren, apsis, ronde achterbouw en het tussenlid tot de pandgrens met de pastorie. De pastorie is afzonderlijk geregistreerd.
- `boomkerk-amsterdam-1-1000.stl` is uit hetzelfde gesloten volume geëxporteerd. De STL meet 50,26 × 30,04 × 51,56 mm op 1:1000 en begint op Z = 0 mm.

Maak de bestanden opnieuw met `node scripts/generate-boomkerk-amsterdam.mjs` vanuit de hoofdmap van deze repository. Optioneel kan `--scale 2000` een STL op 1:2000 genereren.

## Bronnen en keuzes

De voet volgt de BAG-contour. AHN en BAG-3D bepalen de snijdende dakvlakken van het schip en dwarsschip, de lagere zijbeuken met dwarskappen en de dakvolumes rond het koor. De hoofd- en dwarsnok liggen op NAP +23,18 m. De hoogste AHN-cellen bij de hoektoren en vieringtoren liggen op NAP +51,70 m en +31,14 m. De spitsen boven de gemetselde frontalen van de hoektoren en de houten vieringlantaarn zijn met foto's aangevuld. De getrapte koorzijde is opgebouwd uit een hoge ronde apsis, de lage kooromloop en lagere afgeronde zijkapellen. [BAG-3D](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012119680) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

Uit foto's zijn het profiel van de gemetselde frontalen en spitsen, de torenlijsten, galm- en uurwerknissen, de dakkapelletjes, de drie voorportalen, het roosvenster, de steunberen en de ritmiek van rondboogvensters geschat. De lantaarn, portalen en vensters zijn als blinde nissen uitgevoerd. Beeldhouwwerk, sierfriezen, glasroeden, uurwerkwijzers, de torenhaan en kleine metalen bekroningen zijn vanwege de schaal weggelaten. [Schuine bronfoto’s](https://commons.wikimedia.org/wiki/Category:Boomkerk)

## Controle

Vier schuine weergaven zijn vergeleken met de PDOK-gebouwtegel en referentiefoto's. De mesh vormt één volume met 10.804 driehoeken, een vlakke grondzijde en geen ondervlakken waarvoor de geometriecontrole bij 45° steun rapporteert.

[Controlekaart](http://localhost:3000/kaart/52.38326/4.85081/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.38326/4.85081/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 10804 driehoeken zonder steungroepen.
