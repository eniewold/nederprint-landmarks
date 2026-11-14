# Kerk van Noordwijk (Noordwijk)

Rechtgesloten romanogotische zaalkerk van kloostermoppen op de kerkheuvel midden in Noordwijk (Westerkwartier, Groningen), eigendom van de Stichting Oude Groninger Kerken. De kerk is in 1868 verbouwd en geheel in blokvorm gepleisterd; op het westeinde van de nok staat een houten dakruiter met uurwerk en naaldspits. Het model vervangt BAG-pand 0025100000006394 en vormt één gesloten onderdeel (`building:kerk`, genus 0) dat zonder steun op 1:1000 is ontworpen.

## Bestanden

- `kerk-van-noordwijk.glb`: model voor de kaart, meters, Y omhoog.
- `kerk-van-noordwijk.json`: catalogusitem met oorsprong, as, maaiveldpunten en vervangen pand.
- `kerk-van-noordwijk-1-1000.stl` en `kerk-van-noordwijk-1-100.stl`: printbestanden in millimeters, Z omhoog.

Genereer met `node scripts/generate-kerk-van-noordwijk.mjs`.

## Plaats en oriëntatie

De oorsprong ligt in het midden van de BAG-contour, RD (213164,24; 576258,77). De lokale +X-as (0,9486; 0,316477) loopt langs de nok naar het oosten, 18,45 graden ten noorden van oost; dat is het gemiddelde van de BAG-langsgevels (18,1 en 18,5 graden) en de vlakfit van beide dakvlakken in het AHN (18,55 graden). z = 0 ligt op NAP +3,45 m, het maaiveld van de kerkheuvel direct langs de muren. De heuvel loopt binnen 6 m af naar NAP +3,0 tot 3,2 m; die helling zit in het PDOK-terrein en staat niet in het model. De twaalf `groundSamplePoints` liggen 0,75 m buiten de langsgevels en de kopgevels.

## Onderdelen en maten

- **Schip**: 16,1 bij 7,1 m (BAG), zadeldak van 50,2 graden met de nok op NAP +12,03 m (AHN dsm_05m, vlakfit per dakvlak).
- **Goten**: bakgoten 0,42 m buiten de muur, met de bovenkant op NAP +7,65 m (DSM, noordzijde), op een kraag van 45 graden.
- **Gevels**: verbrede gevelhoeken met schouderstukken die boven de goot uitkomen, topgevels 0,25 m boven het dakvlak, en een postament op de top van de oostgevel (NAP +12,6 m; DSM 12,4).
- **Vensters**: in beide langsgevels vier spitsboogvensters in verdiepte boogvelden, als blinde nissen. In de noordgevel zit de ingang tussen de twee westelijke vensters. De oostgevel heeft een halfrond venster ter hoogte van de goot en twee kleine rondboogvensters. De westgevel is blind.
- **Dakruiter**: vierkant, 1,9 m, met één galmgat in elke zijde en een kroonlijst op NAP +14,4 m (DSM). Daarboven staat een achtkante naaldspits met een uitgezwenkte voet tot NAP +18,8 m.

## Geschat en weggelaten

De vensterindeling, de maten van de boogvelden, deur en gevelvensters, de schouderstukken en lisenen, en de vorm en top van de spits zijn geschat naar foto's. Het AHN-DSM geeft op de naald hoogstens NAP +16,83 m, omdat de dunne top tussen de rasterpunten valt. De ronde bogen van de deur en de gevelvensters zijn printbaar spits gemaakt. De windwijzer (leeuw), het uurwerk, de muurankers, de klossen onder de goot, de plint, de pleisterblokken en de dakpannen zijn kleiner dan 0,9 m of vlak in de gevel, en zijn weggelaten. Het lijkhuisje, de grafstenen en het hek rond het kerkhof horen niet bij dit model.

## Bronnen en controle

- [Wikipedia: Kerk van Noordwijk](https://nl.wikipedia.org/wiki/Kerk_van_Noordwijk)
- [Wikimedia Commons: Hervormde kerk (Noordwijk, Groningen)](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Noordwijk,_Groningen)), met foto's van de noord-, noordwest-, noordoost- en zuidoostzijde
- [3DBAG gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0025100000006394)
- [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) en [PDOK AHN WCS, DSM en DTM](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [OpenStreetMap](https://www.openstreetmap.org/way/279034551)

Controleer de oriëntatie, de dakruiter en de aansluiting op de kerkheuvel op [de kaart](http://localhost:3000/kaart/53.16986/6.25700/200/1x1/0).
