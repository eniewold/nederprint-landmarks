# Opstandingskerk (Ridderkerk)

De voormalige gereformeerde kerk staat aan Rijksstraatweg 95–97 in Rijsoord. De kerk is volgens de gemeentelijke kerkenvisie ontworpen door Abraham Pijl en in 1889 in gebruik genomen. BAG registreert 1884 als bouwjaar. In 1916 kwamen de platte zijvleugels erbij. In 1919 werd de achterzijde uitgebreid en in 2004 kwam de huidige entree tot stand. De laatste kerkdienst was in januari 2024. De gemeente gebruikte het gebouw in mei 2026 nog voor de herdenking van de capitulatie. BAG vermeldt een sloopvergunning.

## Bronnen en plaatsing

- [BAG-pand 0597100000204284](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0597100000204284), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0597100000204284) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) voor grondvlak, assen en hoogtes.
- [Gebedshuizenpaspoort](https://raad.ridderkerk.nl/Documenten/Paspoorten-Gebedshuizen-Ridderkerk-2024-1.pdf#page=26), [cultuurhistorische waardenkaart](https://raad.ridderkerk.nl/Documenten/bijlage/2022-03-18-RIB-Cultuurhistorische-waardenkaart-Buitengebied-Ridderkerk-kaart.pdf#page=146) en [gemeentelijk verslag van de herdenking](https://www.ridderkerk.nl/actueel/capitulatie-nederland-herdacht-in-rijsoord/) voor identificatie, bouwgeschiedenis en gebruik.
- [Gevel aan de Rijksstraatweg](https://www.openmonumentendag.nl/monument/opstandingskerk/) en [achterzijde aan de Waal](https://gereformeerdekerken.info/2024/03/20/de-gereformeerde-kerk-te-rijsoord-3/) voor gevels, klokkenlantaarn en spits.
- [Controlekaart](http://localhost:3000/kaart/51.85059/4.59499/200/1x1/0).

Het modelankerpunt ligt op RD (100417, 429409). De lengteas draait 52,46° tegen de klok in vanaf RD-oost en het maaiveld rond het gebouw ligt circa 0,12 m NAP. De nok van het schip meet 11,66 m NAP, de zijvleugels liggen op 6,22–6,28 m NAP. De hoogste AHN DSM-cel is 17,73 m NAP. De top van de spits is tot 18,64 m NAP geschat aan de hand van de AHN-cellen en foto's. Het model vervangt het kerkpand. De naastgelegen pastorie De Fontein is een zelfstandig BAG-pand.

## Model en printcontrole

Het langsdak, de lagere achterkap, de twee platte zijvleugels, de entree en de geveltoren zijn afzonderlijke bouwdelen met gesloten aansluitingen. De 3D-reconstructie bevat alleen het torenvoetje. De geveltoren, spits, galmgaten, raamverdeling en hoekvazen volgen de foto's en zijn vereenvoudigd voor de printschaal. De zijgevelnissen en glazen entree zijn als blind reliëf uitgevoerd. De windvaan en kleine roeden zijn weggelaten.

De binaire STL meet op 1:1000 circa 28,29 × 20,74 × 19,38 mm. De 2.470 driehoeken vormen één gesloten schaal met twee vlakken per ribbe, zonder exact collineaire driehoeken na float32-export. Geen afhangend vlak vraagt ondersteuning bij een grens van 45°. Vier gerenderde aanzichten zijn gecontroleerd naast de PDOK-reconstructie, de actuele luchtfoto en schuine bronfoto's vanaf de Rijksstraatweg en de Waal.

Genereer de modelbestanden met `node scripts/generate-opstandingskerk-ridderkerk.mjs`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
