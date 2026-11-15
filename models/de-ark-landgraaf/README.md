# De Ark (Landgraaf)

Protestantse kerk in Schaesberg (gemeente Landgraaf, Op de Heugden 23, Limburg), ontworpen door Peter Sigmond: eerste steen 27 mei 1967, in gebruik 16 december 1967. Geen monument. Een lage bakstenen doos met platte daken waarop boven de kerkzaal drie evenwijdige, steile leien kappen staan, de "zeilen" van de ark: elk met een smalle nok en aan de straatkant een hoge glazen kop die over de voorgevel uitkraagt. Sinds begin 2025 niet meer in gebruik; volgens Reliwiki wordt de kerk in 2026 gesloopt voor een huisartsenpraktijk met woningen (op de luchtfoto en in de BAG staat hij nog).

Hoogtes (NAP):
- maaiveld +158,2 m langs de voorgevel, achter het pand oplopend tot +159,0 m; modelmaaiveld +158,2 m;
- platte daken en muurrand onder de kappen +161,8 m; hoger achterblok +163,1 m; schoorsteen +164,1 m;
- nok van de drie kappen +168,1 m; kilgoten tussen de kappen van +161,8 m aan de uiteinden tot +167,85 m in het midden;
- onderkant van de glazen koppen +162,8 m.

- Oorsprong RD 199403,56 / 323556,56, midden in de kerkzaal. De X-as loopt langs de voorgevel aan Op de Heugden (`xAxis` [0,919042, 0,39416], azimut 66,8°, uit de BAG-voorgevel), de voorzijde met de glazen koppen wijst naar -Y (zuidzuidoost). De vlakke onderkant ligt 0,3 m onder het modelmaaiveld.
- `groundOffsetMetres` -0,3 en elf `groundSamplePoints` 0,8 m buiten de voorgevel, de westgevels, de achtergevels en de oostgevel.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - de laagbouw naar de BAG-contour: kerkzaal van 15,07 bij 25,55 m, westvleugel en noordelijk deel onder platte daken;
  - het hogere achterblok (13,8 bij 8,5 m) en een schoorsteen tegen de westvleugel;
  - drie kappen op 4,75 m h.o.h. met een nok van 1,2 m breed en zijvlakken onder 74°; aan de buitenkant blijft 0,4 m dakrand op de muur over, tussen de kappen raken de voeten elkaar;
  - aan de straatkant per kap een verticale glazen kop die 1,4 m uitkraagt, met een schuin onderzicht onder 46° terug naar de gevel en wangen die schuin teruglopen naar de voet van de kap; de achterkant zakt steil naar het platte dak;
  - de gevouwen kilgoten: tussen de kappen loopt een vlak onder 43° van de muurrand aan beide uiteinden op tot bijna de nok in het midden;
  - blinde nissen van 0,3 m: de glazen koppen (0,9 m breed) en de glazen entreepui in de zuidgevel van de westvleugel.

Geschat uit foto's en aannames:
- de hoogte van de onderkant van de glazen koppen en de helling van het onderzicht (foto van 2017 vanuit het zuidwesten, geschaald op de muurhoogte en de nok in het AHN); het onderzicht is iets steiler gemaakt (46°) zodat het zonder steun print;
- de nokbreedte en de helling van de zijvlakken: AHN-DSM op 0,5 m met de glazen kop op foto's; de nokken liggen in het AHN 0,15 tot 0,2 m oostelijker dan in de BAG en zijn hier symmetrisch tussen de BAG-gevels gelegd;
- de achterkant van de kappen (geen foto van het noorden): steil uit het AHN-DSM.

Weggelaten:
- de luifel boven de entree en de losse tuinmuur met pijler langs het voorplein (0,5 m dik, buiten het BAG-pand), de hemelwaterafvoeren tussen de kappen, de koepeltjes en de lichtstraat op de platte daken, de belettering en de kaders van de koppen (kleiner dan 0,9 m of minder dan 0,3 m reliëf);
- de uitsprongen van 0,2 m in de BAG-contour onder de kappen.

- Printbestanden: `de-ark-landgraaf-1-1000.stl` en `de-ark-landgraaf-1-100.stl`.
- BAG-pand: 0882100000011045 (kerk, westvleugel en achterblok met de woning in één pand).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult boven de onderkant minder dan 3 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (39 tegen 40 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had de kappen als rechte blokken zonder uitkragende koppen, onderzicht of gevouwen kilgoten;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,69 m boven de voet (min 0,30, max 1,02, het hoogste aan de achterkant);
  - geen buurpand raakt het model (het dichtstbijzijnde, 0882100000010685, ligt 8 m ten westen).
- [Controle op de kaart](http://localhost:3000/kaart/50.90006/6.01834/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/De_Ark_(Landgraaf)): bouwgeschiedenis, architect en opbouw;
  - [Reliwiki](https://www.reliwiki.nl/index.php/Schaesberg,_Op_de_Heugden_23_-_De_Ark): gegevens, sloopplannen en foto's van 2005;
  - [Wikidata](https://www.wikidata.org/wiki/Q13571154);
  - foto's op Wikimedia Commons: [exterieur 2017](https://commons.wikimedia.org/wiki/File:Het_protestantse_kerkgebouw_De_Ark.jpg), [exterieur 1967](https://commons.wikimedia.org/wiki/File:De_Ark_exterieur.jpg) en [interieur 1967](https://commons.wikimedia.org/wiki/File:De_ark_interieur.jpg);
  - [OpenStreetMap](https://www.openstreetmap.org/way/284534439);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0882100000011045): hellingen van de zijvlakken en kilgoten, dakhoogtes;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
