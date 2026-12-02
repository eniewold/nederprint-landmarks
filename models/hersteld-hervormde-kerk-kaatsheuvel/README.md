# Hersteld Hervormde kerk (Kaatsheuvel)

De zaalkerk aan de Zuidhollandsedijk 63 is gebouwd in 1804 en heeft sinds 1999 gemeentelijke monumentstatus, nummer 21. De westelijke voorgevel is in 1951 vernieuwd. De Hersteld Hervormde Gemeente Loon op Zand gebruikt de kerk. Het model omvat BAG-pand `0809100000001618`, inclusief de drie aansluitende lage aanbouwen. De afzonderlijke pastorie op nummer 61 heeft BAG-pand `0809100000001617`. Het kerkhof en het lijkhuisje liggen buiten de modelvoet. [Gemeentelijke Kerkenvisie](https://www.loonopzand.nl/fileadmin/redacteuren/internet/Verhuizen-Wonen-Belastingen/Projecten/Kerkenvisie/16.a._Bijlage_1._Vast_te_stellen_Kerkenvisie_Loon_op_Zand.pdf#page=40) · [Kerkelijke gemeente](https://www.hersteldhervormdekerk.nl/hhk/gemeenten/hersteld-hervormde-gemeente-loon-op-zand) · [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu02_01/sten009monu02_01_0185.php)

## Bronnen en maten

- Grondvlak, aanbouwen en de richting van de nok volgen [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en de [actuele PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). Het pand beslaat 300,97 m² volgens [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0809100000001618).
- De dakvlakken volgen [AHN5 DSM/DTM op 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0) en de LoD2.2-dakvlakken. Maaiveldreferentie NAP +2,62 m, hoofdnok +14,17 m, de lage daken circa +5,72 m, +5,53 m en +5,37 m. De hoogste zekere AHN-rasterwaarde rond de houten dakruiter is +20,07 m. De spits is met raster en foto’s geschat op +20,20 m. De automatische 3D BAG-reconstructie bevat alleen het hoofddak, zonder dakruiter.
- De rondboogvensters, vernieuwde westgevel met gevelsteen en centrale houten dakruiter zijn vergeleken met [de veldfoto van Arcadis uit 2022](https://www.loonopzand.nl/fileadmin/redacteuren/internet/Verhuizen-Wonen-Belastingen/Projecten/Kerkenvisie/16.a._Bijlage_1._Vast_te_stellen_Kerkenvisie_Loon_op_Zand.pdf#page=39) en [een gedetailleerd straatbeeld uit 2007](https://breda-en-omgeving.nl/fotos-kaatsheuvel-deel-1.htm).

## Model en print

De RD-oorsprong is `[129134,409163]`. +X loopt 4,64° rechtsom vanaf RD-oost langs de nok vanaf de westelijke voorgevel. De voet steekt 0,35 m onder het referentievlak.

Het model bevat het langszadeldak, twee gemetselde kopgevels met een nokbekroning, de houten dakruiter en drie lage aanbouwen. De galmgaten, ramen en deuren zijn verwerkt als blinde nissen. De houten lantaarn, nokbekroningen en precieze breedtes en dieptes van de vensters, gevelsteen en entree zijn geschat uit de foto’s. Voor de zuidgevel is het vensterritme afgeleid van de gedocumenteerde noordzijde. De wanden van de lage achteraanbouwen zijn van dichtbij beperkt gedocumenteerd. De fijne windvaan en het raamrooster zijn weggelaten.

Het model is van vier kanten vergeleken met de PDOK-gebouwtegel, schuine foto’s en de luchtfoto. De STL meet 24,25 × 17,10 × 17,93 mm op 1:1000, met bodem op 0 mm. De geometrie bestaat uit één gesloten volume zonder neerwaartse vlakken steiler dan 45°.

Genereer de GLB, catalogus-JSON en binaire STL opnieuw met `node scripts/generate-hersteld-hervormde-kerk-kaatsheuvel.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.67065/5.01328/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1438 driehoeken zonder steungroepen.
