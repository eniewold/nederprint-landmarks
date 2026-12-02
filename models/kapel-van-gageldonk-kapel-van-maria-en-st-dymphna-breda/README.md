# Kapel van Gageldonk (Breda)

De slotkapel aan het Moerenpad is gewijd aan Maria en de heilige Dymphna. De Rijksdienst voor het Cultureel Erfgoed dateert het bestaande bouwwerk in de vroege zestiende eeuw. Hendrick de Keyser Monumenten dateert het vroeger. Omdat die dateringen uiteenlopen, gebruikt het model geen bouwjaarfilter.

## Bestanden en plaatsing

De GLB bevat één gesloten gebouwvolume in meters en de twee binaire STL-bestanden zijn in millimeters, op 1:100 en 1:1000. De STL's hebben allebei een vlakke bodem op z = 0. De JSON legt het model op RD (110375,90, 401809,27). De lokale X-as volgt de nok van de hoofdingang in het westen naar het koor in het oosten, 1,92 graden linksom vanaf RD-oost.

Het model vervangt BAG-pand 0758100000033051. Het losse schuurtje op zijn eigen BAG-contour blijft zichtbaar. Vier terreinpunten aan de voet van de kapel volgen de lichte terreinverhoging. De GLB loopt 0,24 m onder het bemonsterde maaiveld door om de overgang te sluiten.

## Opbouw en maten

- Twee traveeën onder de doorlopende zijvlakken van het steile rieten dak. Drie aanvullende dakvlakken volgen de driezijdige koorsluiting. De rieten dakrand loopt schuin uit boven de muren.
- Tien steunberen met twee schuine afzaten. Aan de westzijde zitten een verdiept korfboogportaal en het omlijste roosvenster. De noorddeur ligt tussen twee steunberen.
- Twee spitsboogvensters op de schuine koorvlakken. Het dichtgemetselde middelste koorvenster is een ondiepe blinde nis.

Het BAG-grondvlak meet 48,72 m². De AHN-dwarsprofielen meten de nokzone op NAP +12,44 tot +12,51 m. De LoD2.2-vlakken snijden elkaar bij NAP +12,81 tot +12,90 m. De afgeronde nok is gemodelleerd op NAP +12,78 m, boven een lokaal maaiveld van circa NAP +2,67 m. Het model meet 10,30 × 6,92 × 10,35 m, inclusief steunberen en vlakke voet.

De hoogte van de afzaten, de dikte van de rieten dakrand en de maten van vensters, portaal en noorddeur zijn uit de foto's geschat. De vensters en deuren zijn blinde reliëfs met afgeschuinde binnenkanten voor de print. Rietstructuur, metselwerk, glas-in-lood en kleine metalen onderdelen vallen onder de printmaat. Tuin, heggen, schuurtje en het natuurlijke talud behoren tot de omgeving van de kapel.

## Controle

Genereer met node scripts/generate-kapel-van-gageldonk-kapel-van-maria-en-st-dymphna-breda.mjs. De generator controleert dat het model een enkel gesloten volume vormt en verwerpt ondervlakken boven de voet die de grens van 45 graden overschrijden. Het model is naast de 3D Basisvoorziening van PDOK en de schuine referentiebeelden vergeleken vanuit noordwest, zuidwest, zuidoost en noordoost.

De kapel is vanuit vier hoeken vergeleken met de PDOK-gebouwtegel en fotomateriaal. In het schuine kaartaanzicht sluit de voet aan op het plateau. De uitsnede van 200 × 200 mm op schaal 1:1000 bevat de hele kapel. Met en zonder ondersteuning levert de export dezelfde 3MF-mesh en previewgeometrie op, zonder steunonderdelen.

## Bronnen

- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0758100000033051) voor de contour, de oriëntatie en de dakvlakken.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de dwarsprofielen, het maaiveld en de kap.
- [Rijksmonumentenregister 10432](https://monumentenregister.cultureelerfgoed.nl/monumenten/10432) en [Hendrick de Keyser Monumenten](https://www.hendrickdekeyser.nl/de-huizen/kapel-van-gageldonk) voor geschiedenis en bouwdelen.
- [RCE-foto vanuit het zuidwesten](https://commons.wikimedia.org/wiki/File:Zicht_op_de_kapel_vanuit_het_zuidwesten_-_Gageldonk_-_20074887_-_RCE.jpg), [foto van het koor](https://commons.wikimedia.org/wiki/File:10432_Kapel_van_Gageldonk.jpg), [foto van de noordzijde](https://commons.wikimedia.org/wiki/File:Kapel_van_Gageldonk_DSCF7360.jpg) en [voorzijde op Princenhage.net](https://www.princenhage.net/index.php?action=view&id=2942&item=news), gebruikt als visuele referentie.
