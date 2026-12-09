# Regenboogkerk (Honselersdijk)

De kerk aan Endeldijk 5 is in 1923 als Rehobothkerk naar ontwerp van H. Onvlee in gebruik genomen. De kerkenvisie dateert de kruisvorm en de vervanging van het oorspronkelijke klokkentorentje door de losse klokkenstoel op 1948. De inventaris van *Monumenten in Nederland* dateert de verbouwing rond 1950. Het gebouw is in 2016 gerestaureerd en kreeg de naam Regenboogkerk. De gemeentelijke kerkenvisie noemt het gebouw een gemeentelijk monument. Het BAG-jaar 1800 komt niet overeen met de bouwgeschiedenis.

## Plaatsing en bestanden

De lokale oorsprong is RD [75522,50, 447415,70], vlak bij de dakruiter. De X-as loopt onder +118,73° over de nok naar het achterterrein. Het referentiemaaiveld ligt op NAP +0,86 m. De kerknok komt bij NAP +13,16 m en de huidige lage kap op de kruising bij NAP +15,34 m.

- `regenboogkerk-honselersdijk.glb` bevat de kerk en klokkenstoel als afzonderlijke gesloten volumes.
- `regenboogkerk-honselersdijk.json` legt de positie en het vervangende BAG-pand 1783100000042653 vast.
- `regenboogkerk-honselersdijk-1-1000.stl` bevat kerk en klokkenstoel los. De afmetingen samen zijn 68,2 × 39,2 × 14,8 mm.
- `regenboogkerk-honselersdijk-grondplaat-1-1000.stl` voegt een printgrondplaat toe die beide onderdelen verbindt.
- `scripts/generate-regenboogkerk-honselersdijk.mjs` genereert beide uitvoeringen uit vaste maten.

## Modelopbouw en schattingen

BAG, luchtfoto, AHN en 3D BAG geven de hoofdas, contour en hoogten. De kruisende kappen, het vooruitstaande portaal met eigen topgevel, de kleine kap op de kruising en het lage achterste zalencentrum Hemelsblauw zijn afzonderlijke bouwdelen. De achterbouw deelt het BAG-pand met de kerk en wordt daarom meegenomen. De losse schuur op BAG-pand 1783100000042137 heeft een eigen PDOK-model.

De rondboognissen, het reliëf in de topgevel, de hoogte en maat van de klokkenstoel en de aantallen gevelramen zijn op basis van foto’s en luchtfoto geschat. De klokkenstoel is op schaal verdikt tot dragende staanders van 0,94 m. Schuin opgebouwde liggers houden de hoofdopeningen zichtbaar en steunvrij. De klok is vereenvoudigd. Naaldwerk, traceringen, hang- en sluitwerk, dakpannen, kozijnverdelingen en zonnepanelen zijn als fijn oppervlakdetail weggelaten.

## Controles

De generator controleert de geslotenheid, samenhang en neerwaarts gerichte vlakken van beide GLB-onderdelen. Het kerkvolume heeft genus 0 met 1526 driehoeken. De gesloten klokkenstoel heeft 480 driehoeken en negen doorlopende openingen. Boven het grondvlak heeft geen van beide volumes een neerwaarts vlak groter dan 0,01 m².

## Bronnen

- [Kerkenvisie Westland, p. 72](https://api1.ibabs.eu/publicdownload.aspx?id=4a114329-bcc3-4a43-ae01-497ce13126be&site=Westland#page=125) en [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0065.php)
- [Honderd jaar kerk in Honselersdijk](https://gereformeerdekerken.info/2023/04/11/kerk-te-honselersdijk-honderd-jaar/) en [Hemelsblauw](https://www.hemelsblauw.org/zaalverhuur/kerkzaal-Regenboogkerk)
- [OpenStreetMap](https://www.openstreetmap.org/way/529801725), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1783100000042653), [AHN Dataroom](https://www.ahn.nl/dataroom) en [PDOK Luchtfoto RGB](https://www.pdok.nl/introductie/-/article/pdok-luchtfoto-rgb-open-)

