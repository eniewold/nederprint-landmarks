# Grote Kerk ’s-Hertogenbosch

Rijksmonument 21600 aan de Kerkstraat. De protestantse gemeente liet de Waterstaatskerk tussen 1818 en 1821 bouwen naar ontwerp van Jan de Greef. De vrijgekomen hoogte boven de viering is bekroond met een kleine lantaarn met koepel. [Rijksdienst voor het Cultureel Erfgoed](https://monumentenregister.cultureelerfgoed.nl/monumenten/21600) · [Protestantse Gemeente ’s-Hertogenbosch](https://pgdenbosch.nl/de-grote-kerk/het-gebouw/)

## Plaats en opbouw

Het model gebruikt BAG-pand `0796100000256181`. Oorsprong RD (149349, 411097), lengteas 82,07° vanaf RD-oost en referentiehoogte +6,98 m NAP. De vijf panden die de kerk raken blijven als afzonderlijke PDOK-objecten zichtbaar. De buitenste punten bij de trappen en lijsten zijn verbreed in het geveldetail. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0796100000256181) · [PDOK AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0)

De kruisende schilddaken en vier lagere hoekvleugels zijn gevormd met dakvlakken uit 3D BAG en AHN. Het hoogste hoofddak ligt rond +31,13 m NAP. De centrale lantaarn is gemodelleerd met een gesloten, achtkantig profiel, afgeschuinde lijsten en een koepelkap. De voortrap rust op het maaiveld. De gevels hebben verdiepte thermenvensters en portalen.

## Vergelijking

Vier schuine vergelijkingen tonen de voorgevel en westelijke hoekvleugel, de zijingang aan de Gasselstraat, de zijgevel uit de smalle straat en een hoger oostelijk standpunt vanaf de Sint-Janskathedraal. Het achterste gevelvlak is deels zichtbaar tussen naburige gebouwen. De versies op basis van 625 actuele app-PDOK-driehoeken en 1424 GLB-driehoeken zijn op dezelfde schaal gerenderd. [Voorgevel](<https://commons.wikimedia.org/wiki/File:Hertogenbosch%2C_'s-_Grote_Kerk_(PKN)_(foto_03-12-2017)_(f2).jpg>) · [Zijingang](<https://commons.wikimedia.org/wiki/File:'s-Hertogenbosch_Rijksmonument_21600_NH_Kerk_zij-ingang_Gasselstraat_3.JPG>) · [Zijgevel](<https://commons.wikimedia.org/wiki/File:Kerkstraat%2C_zijgevel_-_'s-Hertogenbosch_-_20109752_-_RCE.jpg>) · [Hoge oostfoto](<https://commons.wikimedia.org/wiki/File:Stadsgezicht_vanaf_de_toren_van_de_Sint-Janskathedraal_naar_het_westen_met_zicht_op_de_oostgevel_van_de_kerk_-_'s-Hertogenbosch_-_20381317_-_RCE.jpg>)

Van 3.561 AHN-punten binnen de contour ligt 88,9% van de modelhoogten binnen 1 m en 90,2% binnen 2 m. De gemiddelde absolute afwijking is 0,66 m, tegenover 0,50 m van PDOK. In de lantaarnzone plaatsen de 69 vergelijkbare punten de nieuwe vorm gemiddeld 1,16 m van AHN, tegenover 1,99 m voor PDOK. De koepel eindigt op +39,12 m NAP, nabij de hoogste geldige AHN-meting van +39,18 m.

De koepelkromming, geleding van de lantaarn, profielmaten van het hoofdportaal, pilasters, trappen, daklijsten en vensterdieptes zijn uit de foto’s geschat. Het getrapte profiel is beperkt tot drie niveaus op printschaal. De metalen bekroning en dunne raamroeden zijn weggelaten.

## Print en proefexport

De 1:1000-STL meet 42,04 × 26,28 × 32,60 mm. GLB en beide STL’s beschrijven één gesloten volume. Op beide printschalen treden nul overhangen steiler dan 45° op en berekenen V2 en V3 geen steun. Bambu Studio met nozzle 0,4 mm, lagen van 0,2 mm en steun uit berekende 163 lagen tot 32,6 mm zonder waarschuwingen.

De kaartlaag is aan en uit vergeleken. De volledige kerk inclusief de acht hoogste koepelpunten zit in de gecontroleerde V3-proefexport van 100 × 100 mm op 1:1000. De uitsnede bevat geen steunobject voor de kerk. [Controlekaart](http://127.0.0.1:3000/kaart/rd/149349.07/411097.28/1:380/1x1/359.94)

Genereer de GLB, manifest en beide STL’s opnieuw met `node scripts/generate-grote-kerk-s-hertogenbosch.mjs`.
