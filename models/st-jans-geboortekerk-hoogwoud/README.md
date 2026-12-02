# St.-Jans Geboortekerk (Hoogwoud)

De St.-Jans Geboortekerk aan Herenweg 7 is een provinciaal monument. De eerste steen werd gelegd in 1863 en de kerk werd op 17 juli 1865 ingewijd. Th. Molkenboer ontwierp de driebeukige pseudobasilicale kruiskerk met vijfzijdig koor. De toren met drie geledingen en achtzijdige kloklantaarn wordt toegeschreven aan W.B.G. Molkenboer.

## Plaats en opbouw

- RD-oorsprong `[124929, 525117]`. Positieve lokale X wijst langs de lengtenok naar de toren aan de Herenweg. Positieve Y wijst naar de noordflank. De vloer ligt op het referentiemaaiveld van circa +0,36 m NAP.
- `NL.IMBAG.Pand.0432100000004317` omvat het hoofdgebouw. De zuidelijke transeptafsluiting en de lage aansluitende ruimten vallen binnen `NL.IMBAG.Pand.0432100000004275`. De twee BAG-eenheden zijn hier één doorlopend bouwvolume. Het vloeroppervlak dekt 1.018,84 m² van de BAG-contour van 1.020,73 m². De afzonderlijke pastorie heeft BAG-identificatie `0432100000004255`.
- De oost-westkap en de dwarse zadeldaken kruisen ter hoogte van het kleine vieringtorentje. De nok van het schip ligt rond +16,90 m NAP. De vijfzijdige koorafsluiting, de lagere zijbeuken en de verschillende daken van de aangebouwde volumes volgen de gemeten dakvlakken.
- AHN meet nabij de top van de straatspits +40,81 m NAP en bij de top van het vieringtorentje +24,07 m NAP. Met het verloop van beide spitsen zijn de toppen getekend op respectievelijk +41,19 m en +24,29 m NAP.

## Schattingen en printschaal

De geledingen, de galmnisjes, de versnijdingen van de spits, het rondboogportaal, raamgroepen en de doorsneden van de steunberen zijn geschat uit de straat- en schuine foto’s. De onderlinge overgangen en dakranden van de lage annexen zijn vereenvoudigd met de orthofoto en hoogtegegevens. Fijn maaswerk en metalen toppen liggen onder de schaalgrens.

De GLB bevat één gesloten gebouwvolume. Op 1:1000 meet de STL 45,42 × 32,51 × 40,83 mm. De generator controleert de 4.264 driehoeken op gesloten geometrie en steunbehoevende vlakken. De nisjes blijven op printschaal ondiep. De uitstekende torenbanden lopen schuin op.

Genereer met `node scripts/generate-st-jans-geboortekerk-hoogwoud.mjs`.

## Bronnen

- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG hoofdgebouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0432100000004317) en [transept en aanbouwen](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0432100000004275) voor contouren en dakvlakken.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor maaiveld en hoogtegegevens en [PDOK-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de dakovergangen en aanbouwen.
- [Kerkenvisie Opmeer 2025, p. 58](https://cuatro.sim-cdn.nl/opmeer/uploads/kerkenvisie_2025.pdf?cb=B7rJJgyO#page=58) en [Open Monumentendag](https://www.openmonumentendag.nl/monument/sint-jans-geboorte-kerk/) voor de schuine foto, de voorgevel en de bouwgeschiedenis.
- [Monumenten in Nederland, Noord-Holland](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0085.php) voor de typologie en de toeschrijving van de toren.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.71261/4.94222/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
