# Ticketloket Open Havenfront (Amsterdam)

Kleine vaste opstal op de rondvaartsteiger bij de Prins Hendrikkade. De
BGT onderscheidt de steiger, het gebouwtje van 2,27 × 2,30 m en de luifel
van 3,71 × 3,74 m. Alleen het loket met luifel is gemodelleerd. Het heeft
geen afzonderlijk BAG-pand in de inventaris en vervangt geen PDOK-gebouw.
Het bouwjaar is onbekend. Het loket is terug te zien in de gemeentelijke
opname van juni 2025 en op de actuele PDOK-luchtfoto.

## Plaatsing en maatvoering

Het middelpunt op RD 121761.019, 487827.457 ligt op het PDOK-wateroppervlak.
X wijst naar het oosten en Y naar het noorden. De PDOK-terreinmesh geeft
42,933 m ellipsoïdaal op dit punt en 4 m ten noorden en zuiden hiervan.
Het steigerdek ligt in AHN rond NAP +0,27 m en is circa 0,33 m boven het
wateroppervlak in de kaart geplaatst. De volle sokkel reikt 0,75 m onder
het waterpeil voor aansluiting in kaarten waarop de steiger ontbreekt.

De verhoogde vierkante reclameband met verdiept midden volgt het gemeten
hoogteverschil van circa 0,7 m ten opzichte van de luifel. Deurpositie,
dagmaten en profielen van de nissen zijn geschat. Onderkant en lateien
zijn afgeschuind voor steunvrij printen. Lettering, losse borden, boten
en de tijdelijke schaduwdoeken zijn weggelaten.

## Reproductie

Draai `node scripts/generate-ticketloket-open-havenfront-amsterdam.mjs`
in de modelrepo. De generator produceert de GLB, het catalogusbestand
en de STL op 1:1000 en controleert onderdeel, sluiting en overhang.

## Bronnen

- [BGT overig bouwwerk](https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/overigbouwwerk), `G0363.10d53aa4802e4809bf6febd3204b5bc8`
- [BGT gebouwinstallatie](https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/gebouwinstallatie), `G0363.0b1567736e1d4511b9c60188367790ff`
- [AHN DSM](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panorama 16 juni 2025](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02671/equirectangular/panorama_2000.jpg)
