# Vrije Baptisten Gemeente Bethel (Hattem)

Bethel is het kerkgebouw van de Vrije Baptisten Gemeente aan de Hessenweg 84 in Hattem. Het is geen monument. De BAG geeft als bouwjaar 1920, maar het huidige complex is grotendeels het resultaat van een forse uitbreiding of nieuwbouw uit 2003, naar een ontwerp van De Velde-Dekkers uit Kampen (Reliwiki). De kern is een vierkante kerkzaal onder een rood pannen tentdak in mansardvorm: steile vlakken van 52 graden rond een plat middenstuk. Aan de oostkant zit een uitgebouwde erker met drie hoge vensters tussen roze penanten, die als een platte dakkapel in het tentdak snijdt. Aan de noordkant staat een vleugel met een rood zadeldak, met daartussen een platte strook met lichtkoepels. Rondom liggen platte bouwdelen: in het westen de grote zaal van 2003 met een glazen lichtband onder de dakrand, in het zuiden een strook met de entree en gekleurde vensters, in het zuidoosten een schuin geplaatste platte vleugel en in het noorden een lage platte strook. In de BAG is het geheel één pand.

## Bestanden

- `vrije-baptisten-gemeente-bethel-hattem.glb`: één node `building:kerk`, meters, Y omhoog.
- `vrije-baptisten-gemeente-bethel-hattem.json`: catalogusitem.
- `vrije-baptisten-gemeente-bethel-hattem-1-1000.stl` en `vrije-baptisten-gemeente-bethel-hattem-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 200186,40, 498516,47, midden in de kerkzaal, op NAP +4,0. Volgens het AHN (dtm_05m) ligt het maaiveld rondom op NAP +3,9 tot +4,1. De voet loopt door tot NAP +3,7. `groundOffsetMetres` is -0,3. Twaalf `groundSamplePoints` liggen 0,5 tot 1 m buiten de gevels, rondom het hele complex.

De X-as loopt langs de noordgevel naar het oosten: -6,95 graden in RD. Dat is gelijk aan de BAG-noordgevel, de nok van het zadeldak en de randen van het tentdak in de 3D BAG (-6,9 tot -7,1 graden). +Y wijst naar het noorden. Het gebouwstelsel heeft (0, 0) op de zuidwesthoek van de BAG-contour (RD 200161,37, 498509,45); de oorsprong ligt daarin op (24, 10).

## Onderdelen

Hoogtes komen uit de 3D BAG (LoD2.2, rmse 0,19 m, AHN4 2022) en zijn gecontroleerd in het AHN-DSM per 0,5 m.

- **Kerkzaal**: 13,6 bij 12,85 m onder een tentdak. Het platte middenstuk ligt op NAP +12,12 en meet 7,3 bij 5,9 m. Het zuid- en westvlak beginnen op de platte daken ernaast (NAP +8,41) met een helling van 1,25 en 1,27. Het noordvlak loopt door tot NAP +7,1 op de tussenstrook (helling 1,27) en het oostvlak tot het dak van de erker (NAP +9,78, helling 1,29).
- **Oosterker**: 1,8 bij 9,8 m met een plat dak op NAP +9,8 en een daklijst op een kraag van 45 graden. Er zijn vier penanten van 0,3 m en drie hoge vensters van 1,4 m breed, van NAP +4,6 tot +9,1.
- **Noordvleugel**: 12,35 bij 7,05 m met een zadeldak (oost-west). De nok ligt op NAP +11,78, de goten op NAP +7,05 en de helling is 1,34. Het overstek van 0,3 m rust op een kraag. Aan de oost- en westkant staan topgevels. Op het noordvlak zitten twee dakramen van 1,0 bij 1,2 m (luchtfoto).
- **Tussenstrook**: plat dak op NAP +7,12, met drie lichtkoepels van 1,2 m in het vierkant (luchtfoto).
- **Westzaal (2003)**: BAG-contour met een plat dak op NAP +8,42 en een boeiboord van 0,3 m op een kraag. Onder de dakrand loopt een glazen lichtband van NAP +6,85 tot +7,6 langs de zuid- en westgevel, in vakken van circa 2,2 m tussen stijlen. Op de hoeken blijven penanten van 0,9 m staan. In de westgevel zit een glazen deur.
- **Zuidstrook**: plat dak op NAP +8,41 voor de kerkzaal, met de dubbele entreedeur van 1,8 m en twee gekleurde vensters van 0,9 m.
- **Zuidoostvleugel**: plat dak op NAP +7,2, schuin geplaatst op -18,7 graden (BAG-hoekpunten). Er zijn drie vensters in de zuidwestgevel en een deur in de oostgevel.
- **Noordstrook**: plat dak op NAP +7,15, van de westgevel tot de noordvleugel.
- **Vensters en deuren**: blinde nissen van 0,35 m diep met een plafond van 45 graden.

## Vervangen panden

- `0244100000001529`: het hele complex.

Het kleine pand uit 2025 ten oosten van de zuidoostvleugel (`0244100000016593`) en de schuur uit 2020 ten noorden (`0244100000001595`) staan los van de kerk en blijven staan. In de controle-export raken ze het model niet.

## Geschat en weggelaten

**Geschat:**

- De maten van de vensters, deuren, lichtband en penanten komen uit drie foto's op Reliwiki. Twee daarvan zijn van vóór de uitbreiding van 2003 (de oosterker en het tentdak zijn daarop gelijk). De noord- en oostgevels staan op geen foto: de vensters in de topgevels en de oostgevel van de noordvleugel zijn aangenomen, en de noordstrook heeft geen openingen gekregen.
- De posities van de lichtkoepels en de dakramen komen van de luchtfoto. Hun hoogte is geschat.

**Weggelaten:**

- de ventilatiekappen op het dak van de westzaal, de lantaarnpaal, de regenpijpen, de witte stijlen in de lichtband en de pergola bij de zuidoostvleugel: kleiner dan 0,9 m.
- de witte entreeportiek met het opschrift BETHEL: die staat op de foto's van vóór 2003, maar niet op de nieuwere foto en niet in de 3D BAG.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (27 naar 26 gebouwen).
- Het PDOK-maaiveld ligt binnen de muren mediaan 0,58 m boven de voet (min 0,28, max 0,72 m).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Hattem,_Hessenweg_84_-_Bethel>
- OpenStreetMap: <https://www.openstreetmap.org/way/271963665>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0244100000001529>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- Luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
