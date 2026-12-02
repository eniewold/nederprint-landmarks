# Gereformeerde Gemeente in Nederland (Dinteloord)

De bakstenen zaalkerk aan de Wilhelminastraat 20 is op 1 oktober 1930 in gebruik genomen. De gemeente Steenbergen vermeldt het gebouw als waardevol gebedshuis van omstreeks 1930. Die datering wijkt af van het BAG- en OSM-jaar 1925. Het kerkgebouw is in gebruik bij de Gereformeerde Gemeente in Nederland (buiten verband).

## Bestanden en plaatsing

- GLB in meters met één gesloten node, `building:kerk`.
- Catalogus-JSON in RD met oorsprong `[84497, 405993]`. De +X-as volgt de nok van de Wilhelminastraat naar de achtergevel en ligt op 51,823° linksom vanaf RD-oost.
- Binaire STL in millimeters op schaal 1:1000, met een vlakke voet.

Het model vervangt uitsluitend BAG-pand `0851100000007836`. De twee platte bouwdelen tegen de achtergevel vallen binnen hetzelfde pand en zijn meegenomen. De naburige woningen en bijgebouwen blijven in PDOK beschikbaar. Het AHN-maaiveld rond de kerk ligt op NAP +0,21 tot +0,34 m.

Genereer de bestanden opnieuw met `node scripts/generate-gereformeerde-gemeenten-in-nederland-dinteloord.mjs`.

## Bouwvorm en gemeten maten

- Zaal onder twee doorlopende dakvlakken met een nok op ongeveer NAP +11,78 m. Het laagste dakraster langs de gevel ligt rond NAP +4,5 m.
- Vierkante dakruiter met vierzijdige spits. Het AHN meet de hoogste rastercel op NAP +17,40 m. De lage schoorsteen bij de achternok haalt NAP +12,09 m in het raster.
- Drie hoge rechthoekige vensters met een gedeelde onderdorpel, twee kleine nissen in de straatgevel, en een terugliggende deur onder een vlakke luifel. De zijgevels hebben terugliggende vensters en lage steunberen.
- Lage achterbouw met twee platte volumes op circa NAP +3,81 en +3,03 m. De luchtfoto en het AHN laten hetzelfde onderscheid zien.

## Schattingen en vereenvoudigingen

De voet van de dakruiter, de maat van de schoorsteenkap, de bovenkanten van de steunberen, de vensterverdeling en de vorm van portaal, luifel en treden volgen fotoverhoudingen. De dakruiter is tussen de gemeten hoogtepunten met een rechte spits gemodelleerd. De uitsparingen geven het ritme van de smalle vensterstroken. Roeden, baksteenvoegen, dakpannen, regenpijpen, de dunne spitsbekroning en het erfhek vallen onder de printmaat. De achterbouw volgt de gemeten buitenschil. Achtergeveldetails zonder controleerbare beeldbron zijn weggelaten.

## Geometriecontrole

De generator controleert dat de kerk uit één gesloten en verbonden volume zonder inwendige gaten bestaat. De neerwaartse vlakken boven de vlakke voet blijven binnen de overhanggrens van 45°. De STL heeft status `NoError`, genus 0 en 942 driehoeken. Het volledige model meet 22,82 × 12,69 × 17,18 mm op 1:1000.

Op de 3D-controlekaart is de kerk herkenbaar aan het drievoudige hoge venster, de luifel en de dakruiter. De vier schuine renders zijn naast de standaardtegel en de beeldbronnen gelegd. Een preview-uitsnede van 200 × 200 mm op 1:1000 bevat het hele model inclusief de twee achterbouwvolumes. De gebouwmesh en de previewmesh zijn identiek met v3 en met ondersteuning uit. Beide exports bevatten nul steungroepen.

## Bronnen

- [Gereformeerde Gemeente in Nederland (buiten verband)](https://gergeminnedbv.nl/) voor het huidige gebruik en adres.
- [Welstandsnota Steenbergen](https://zoek.officielebekendmakingen.nl/gmb-2020-171059.html) en [De Saambinder, februari 2023](https://www.digibron.nl/viewer/collectie/Digibron/id/tag%3Ade-saambinder%2C20230209%3Anewsml_e3b8beff31fd9ac90e1595c225fb52c7) voor datering en ingebruikname.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0851100000007836), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contour, dakvlakken en hoogtes.
- [Gevelbeelden van Hollestelle, Ens, via Reliwiki](https://reliwiki.nl/index.php?title=Dinteloord,_Wilhelminastraat_20_-_Geref._Gem._in_Ned._Buiten_Verband) en [zijgevel, juni 2007, via Breda en Omgeving](https://breda-en-omgeving.nl/fotos-dinteloord-deel-1.htm) voor de gevelverhoudingen.
