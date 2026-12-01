# Sint Donatuskapel (Weert)

De neogotische Sint-Donatuskapel aan Sint Donatuskapelstraat 1 in Hushoven is rijksmonument 527321. Omwonenden lieten het schip in 1868–1872 bouwen naar een ontwerp van deken Boermans. Het vijfzijdig gesloten koor is toegevoegd in 1885–1890. De laatste grote restauratie verliep in fasen tussen 2015 en 2020. [Rijksmonumentenregister via Monumenten.nl](https://www.monumenten.nl/monument/527321) · [Meertens Instituut](https://bedevaart.meertens.knaw.nl/plaats/1528) · [Open Monumentendag Weert](https://www.openmonumentendag.nl/wp-content/uploads/2019/01/GemWeert_OpenMonumentendag_LowRes.pdf#page=20)

## Grondslag en bouwdelen

- Het model vervangt het bestaande BAG-pand `0988100000009767`, met een gemeten grondvlak van 99,30 m². De RD-oorsprong is `[176649, 363764]`. De lokale +X-as volgt de schipnok naar de zuidoostelijke voordeur onder −34,42° ten opzichte van oost. De contour, de twee steile schipvlakken en de aansluiting van het lagere koor volgen BAG, 3D BAG en AHN. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000009767) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- De gemodelleerde schipnok ligt op NAP +44,39 m. De lagere koornok begint bij NAP +42,31 m. De klokkengevel bereikt NAP +47,87 m, geijkt met lokale AHN-reflecties en foto’s. Het laagste bemonsterde kaartmaaiveld is +77,0976 m ellipsoïdaal. De overeenkomstige AHN-terreincel ligt op NAP +32,744 m. De modelvoet reikt 0,46 m onder dit peil. [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0)
- Het entreevolume heeft een eigen steil dak, gemetselde schouders en een spitsboog om de voordeur. Hoger in dezelfde gevel staan twee spitsboogvensters met een rond veld, een kleinere blinde nis en het klokkenhuis. Vier spitsbogen per schipzijde, lisenen, twee doorgaande gevelbanden en de lage kooruitbouw met eigen zijdeuren, steunberen en rond achtervenster behouden de zichtbare indeling. [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/hushoven/donatuskapel) · [Actuele voordeur](https://www.nederweert24.nl/2026/02/09/nieuw-informatiebord-bij-rijksmonument-sint-donatuskapel-op-hushoven/) · [Opleverfoto Zandenbouw](https://www.zandenbouw.nl/nieuws.php)

## Schattingen en schaal

De gevelbreedtes komen uit de BAG. Hoogtes van de schouderstukken, de vorm van de klokkengevel en de raam- en deurmaten zijn geschat uit de foto’s. De klokkenopening is op beide zijden een ondiepe nis, zodat de kern van het klokkenhuis op 1:1000 draagkracht houdt. De deuromlijsting volgt de buitenste spitsboog met vereenvoudigde binnenrand en rond bovenlicht. De schouderstukken, tuiten en speklijsten zijn als doorlopende profielen uitgevoerd. Fijne kruisarmen, metalen bekroning, glasroeden en afzonderlijke sierstenen zijn weggelaten.

De GLB bevat één gesloten `building:kapel`-volume met 3.666 driehoeken. Het 1:1000-STL meet 16,66 × 7,25 × 15,59 mm inclusief de voet onder maaiveld. Het 1:100-STL is dezelfde geometrie op 166,65 × 72,51 × 155,86 mm. Alle drie meshbestanden hebben nul neerwaarts gerichte facetten steiler dan 45° boven de bodem. V2 en V3 berekenen op beide schalen 0,00 mm³ steun.

## Genereren

Vanuit de modelrepository

```sh
node scripts/generate-sint-donatuskapel-weert.mjs
```

De 1:1000-proefuitsnede bevat het hele model en de 3MF zonder steundelen voor het landmark. Bambu Studio maakte 78 lagen tot 15,6 mm zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/176648.61/363763.72/1:380/1x1/0.24)
