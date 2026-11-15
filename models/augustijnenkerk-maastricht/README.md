# Augustijnenkerk (Maastricht)

Voormalige kerk van het augustijnenklooster aan de Kesselskade 43 in het centrum van Maastricht. Gebouwd van 1609 tot 1659 op de plaats van de kapel van Maria-ten-Oever en ingewijd in 1661. Een niet-georiënteerde zaalkerk van vijf traveeën in vroege Luikse barok, van baksteen met mergel en Naamse steen, met de barokke voorgevel naar het oosten. Het rechthoekige koor aan de westkant kwam er rond 1920 bij (Victor Marres en Willem Sandhövel), toen de kerk parochiekerk van Sint Joseph werd. Rijksmonument 27175; nu in gebruik als repetitieruimte en evenementenzaal.

Hoogtes (NAP):
- maaiveld voor de oostgevel +47,3 m (AHN-DTM), oplopend naar +47,6 tot +48,0 m langs de zuidgevel en +48,8 tot +49,0 m bij het koor en de westaanbouw; modelmaaiveld +47,3 m;
- schip: goten +62,8 m (zuid) en +62,2 m (noord), nok +74,8 m, dakhellingen 57,5° en 55,4°, wolfseind van 63° vanaf +71,2 m;
- oostgevel: plint +50,2 m, onderste hoofdgestel +57,6 m, bovenste kroonlijst +62,7 m, attiek +65,9 m, frontonvoet +69,6 m, top +75,3 m;
- dakruiter: schacht tot +77,6 m, klokvormige kap tot +79,7 m, top +81,7 m (zonder kruis);
- koor: goten +61,75 m, nok +69,5 m; noordvleugel: goten +58,1 m, nok +64,85 m; westaanbouw: goten +58,1 en +57,3 m, plat op +61,75 m;
- lage bouwdelen aan de noordkant: plat dak +53,1 m, opbouw +56,8 m; schoorsteen +70,7 m.

- Oorsprong RD 176565,12 / 317926,81, onder de nok van het schip. De X-as wijst langs de nok van het koor naar de voorgevel (`xAxis` [0,993572, 0,113203], 6,5° ten opzichte van de RD-x-as; uit een vlakfit op de twee dakvlakken in het AHN-DSM), Y naar het noorden. Het modelmaaiveld ligt op NAP +47,3 m.
- `groundOffsetMetres` -0,15 en tien `groundSamplePoints` 0,6 tot 1,2 m buiten de zuidgevel, de oostgevel, de noordgevel en het koor; de laagste, voor de oostgevel, bepaalt de voet.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - schip van 36,65 bij 16,35 m onder een zadeldak met wolfseind in het westen en kroonlijsten op een kraag van 45°; pilasters van 1,17 m op de traveegrenzen (6,24 m) en de hoeken van de zuidgevel;
  - oostgevel met dubbele hoekpilasters en twee pilasters rond de middentravee, plint, onderste hoofdgestel (onderbroken door het middenvenster), bovenste kroonlijst, attiek met lijst, voluten op de schouders en een fronton van 49°;
  - drie dakkapellen op het zuidvlak en twee op het noordvlak, elk met een zadeldakje;
  - dakruiter op de nok bij de westhoek: vierkante schacht van 2,6 m met galmgaten en lijst, achtzijdige klokvormige kap, lantaarn en naald;
  - schoorsteen op de westgevel van het schip;
  - rechthoekig koor onder een zadeldak met topgevel in het westen, hoekpilaster, kroonlijst en een dakkapel;
  - dwarse vleugel ten noorden van het koor onder een zadeldak met topgevel naar het noorden;
  - lage westaanbouw onder een afgeplat zadeldak (tot de BAG-grens; het dak loopt in het buurpand door);
  - lage bouwdelen met plat dak aan de noordkant binnen hetzelfde BAG-pand, met een kleine opbouw.
- Gevelreliëf als blinde nissen van 0,25 tot 0,95 m diep (plafond onder 45°):
  - schip: een hoog rondboogvenster per travee in de zuidgevel, en in de noordgevel in de vier traveeën boven de lage bouwdelen;
  - oostgevel: rondboogdeur in de plint, groot rondboogvenster in de middentravee, rondboogvensters onder en nissen boven in de zijtraveeën;
  - koor: groot rondboogvenster boven een rechte deur in de zuidgevel;
  - dakruiter: een galmgat per zijde.

Geschat uit foto's en aannames:
- de opbouw van de oostgevel (lijsten, attiek, voluten, fronton, vensters en deur): van de frontale RCE-opname 20147053, geschaald op de gevelbreedte uit de BAG en gecontroleerd met de nok en de AHN-DSM op de gevelhoeken;
- de vensters van het schip: van foto's van het zuidoosten; die van de noordgevel zijn aangenomen gelijk aan de zuidkant;
- het venster, de deur en de dakkapel van het koor: van een foto van het zuiden;
- de vorm van de dakruiter (achtzijdige klokkap en lantaarn): van foto's, de maten uit de AHN-DSM;
- de dakkapellen: plaats uit verhogingen van 0,8 tot 1,2 m in de AHN-DSM, maat van foto's; de noordvleugel, westaanbouw en lage bouwdelen uit de AHN-DSM en de 3D BAG.

Weggelaten:
- kruis, wapens, cartouches, festoenen, de schelpnissen boven de zijvensters, het medaillon in het fronton en de spiralen van de voluten als reliëf (minder dan 0,3 m reliëf);
- de bordestrap voor de hoofdingang en de trap bij de koordeur (lager dan 0,9 m), en het hekwerk.

- Printbestanden: `augustijnenkerk-maastricht-1-1000.stl` en `augustijnenkerk-maastricht-1-100.stl`.
- BAG-pand: 0935100000021472 (schip, koor, noordvleugel, westaanbouw en de lage bouwdelen in één pand).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult boven de onderkant niets bij (minder dan 3 % in volume en doorsneden);
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (73 tegen 74 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had de massa's en dakvlakken, maar geen dakruiter, dakkapellen, schoorsteen, pilasters, kroonlijsten, gevelopbouw met voluten en fronton of vensters;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 1,63 m boven de voet (min 0,27, max 2,04): het terrein loopt van de Kesselskade naar het koor 1,7 m op, en de vlakke voet staat op de laagste kant zodat de oostgevel niet zweeft.
- [Controle op de kaart](http://localhost:3000/kaart/50.85078/5.69322/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Augustijnenkerk_(Maastricht)): bouwgeschiedenis, opbouw van gevel en dak, koor;
  - [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/27175);
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Augustijnenkerk_(Maastricht)), van het oosten, zuidoosten en zuiden, en de RCE-opnamen;
  - [OpenStreetMap](https://www.openstreetmap.org/way/275826845);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000021472): dakvlakken, hellingen, nokken en goten;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
