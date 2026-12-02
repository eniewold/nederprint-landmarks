# Sint-Jozefkerk (Bennebroek)

De neogotische Sint-Jozefkerk aan Kerklaan 11 dateert uit 1900 en is ontworpen door Nicolaas Nelis. De noordelijke ingang kreeg een noodgevel. De geplande verlenging en de voorgeveltoren zijn nooit gebouwd. De dakruiter staat op de viering. De kerk is een gemeentelijk monument binnen het Sint-Luciacomplex. De laatste viering was op 27 maart 2022 en in februari 2023 werd het gebouw formeel aan de eredienst onttrokken. De gemeente beschrijft de kerk als leegstaand in de voorontwerp-omgevingsvisie.

## Bronnen en maten

- [Historische Vereniging Heemstede-Bennebroek](https://hvhb.nl/cpt_erfgoed/st-jozefkerk/), [geschiedenis van de parochie](https://www.heiligefamilie.nl/sint-jozef-geschiedenis), [sluiting en onttrekking aan de eredienst](https://www.heiligefamilie.nl/sint-jozef), [lokale canon](https://www.canonvannederland.nl/nl/noord-holland/heemstede-en-bennebroek/het-rijke-roomse-leven/de--32589182) en [voorontwerp-omgevingsvisie Bloemendaal](https://gemeenteraad.bloemendaal.nl/Documenten/02-Voorontwerpomgevingsvisie-2025001629.pdf#page=53).
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0377100000002728). Kerk-BAG `0377100000002728` is 762,61 m². De noordwestelijke pastorie `0377100000000196` en het omringende klooster `0377100000002727` hebben een eigen BAG-contour. De lage westelijke overgang en zuidelijke uitbouw zijn onderdeel van de kerkcontour. RD-oorsprong (101375, 481544), lokale X-as −45,5° vanaf RD-oost en entree aan de positieve Y-zijde.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) (AHN5 DSM en DTM op 0,5 m) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). DTM-monsters langs de kerkvoet vallen op circa +0,51 tot +0,96 m NAP. De modeldatum is +0,63 m NAP en de kaart gebruikt grondmonsters met offset 0 m.
- De hoofd- en dwarskap meten rond +19,15 m NAP. AHN geeft bij de dakruiter meerdere cellen tussen +25,0 en +25,73 m NAP en één centrale terugkaatsing tot +27,11 m. De kap is geschat op +26,10 m NAP, passend onder de metalen bekroning.
- [Vooraanzicht en historisch beeld van het ensemble](https://hvhb.nl/cpt_erfgoed/st-jozefkerk/) en [schuine oost- en westfoto’s uit de erfgoeddocumentatie](https://ilibrariana.wordpress.com/2018/10/23/rie-van-helden-zuster-sophia-schrijfster-rie-van-ipenburg/). Trapvorm, raam- en deurnissen, het roosvenster, de muurdammen en de versmalde spits zijn op foto geschat. Door het klooster afgeschermde aanhechtingen zijn vereenvoudigd op basis van BAG, AHN en de luchtfoto. Het kruis, de fijne roeden en de baksteenbanden zijn weggelaten op printschaal.

## Model en print

- De node `building:kerk` omvat het Griekse kruis met gekruiste kappen, de driezijdige koorsluiting, de voorgevel met portaal en de slanke dakruiter.
- `sint-jozefkerk-bennebroek-1-1000.stl` is 31,87 × 34,94 × 25,97 mm met een vlakke bodem. Manifold meldt één gesloten lichaam met genus 0 en 1.918 driehoeken. De geometrische controle geeft geen neerwaartse vlakken steiler dan 45° boven de bodem.
- Reproduceer vanuit de repo met `node scripts/generate-sint-jozefkerk-bennebroek.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.31923/4.60069/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
