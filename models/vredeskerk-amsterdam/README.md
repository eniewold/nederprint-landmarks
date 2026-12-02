# Vredeskerk (Amsterdam)

De Vredeskerk aan het Vredeskerkplein, voluit Onze-Lieve-Vrouw Koningin van de Vrede, is ontworpen door Jos Bekkers en in 1924 ingewijd. De rooms-katholieke parochie houdt er vieringen. Kerk en pastorie zijn één BAG-pand. De dwars geplaatste pastorie, de lage verbinding ernaartoe en de kleine ruimten langs het koor horen daarom bij het model. De naburige schoolgebouwen en het plein vallen erbuiten.

## Bronnen en maten

- [Geschiedenis van de parochie](https://www.amsterdam.vredeskerk.nl/his.index.htm), [actuele parochieagenda](https://vredeskerk.nl/vieringen.index.htm), [gemeentelijk monument 200461](https://allesover020.nl/monument/vredeskerk-amsterdam-gm200461/) en [historische bouwbeschrijving bij het bisdom](https://bisdomhaarlem-amsterdam.nl/?id=6231&p=news).
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012107328). Oppervlakte van BAG-pand `0363100012107328` circa 1.799,6 m². RD-oorsprong (121120, 484777), lokale X-as 4,02° vanaf RD-oost, richting koor.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) (AHN5 DSM en DTM op 0,5 m) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). DTM-monsters langs plein, straten en tuinzijden liggen op circa +0,80 tot +1,25 m NAP. De modeldatum is +1,05 m NAP. De kaart bemonstert de grond op lokale posities met offset 0 m.
- Hoofdnok circa +23,35 m NAP, dwarse nok circa +18,27 m en pastorie circa +16,17 m. Rond het torenmidden geeft AHN circa +48 m op het bovenste dakvlak en +50,9 tot +51,0 m op het smalle topornament. De top van de leien kap is uit het puntprofiel en de foto's geschat op +49,36 m NAP. De vier frontalen pieken rond +41,5 m NAP. De historische hoogte van 50 m omvat de ijzeren spits.
- [Schuine foto's van kerk en pastorie](https://amsterdamopdekaart.nl/1850-1940/Vredeskerkplein/Vredeskerk) en [gevel- en torenfoto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Vredeskerk_(Amsterdam)). De grote vormen zijn gemeten uit BAG/AHN. De breedtes en diepten van de galmnissen, lisenen, klok- en roosvensters, portaal, pastorievensters, dakkapellen en dakruiter zijn geschat uit de foto's. De verborgen aansluitingen van lage aanbouwen aan de tuinzijde volgen de zichtbare randen en gemeten dakvlakken. Het ijzeren topornament, de kleine roeden en het tegelpatroon zijn wegens de printschaal weggelaten.

## Model en print

- De gebouwvorm bestaat uit het schip met zadeldak, lagere zijbeuken en kapellen, het dwarsschip, het gefacetteerde koor, de asymmetrische toren met vier frontalen en tentkap, en de schuin aansluitende pastorie.
- `vredeskerk-amsterdam.glb` gebruikt node `building:kerk` in meters. `vredeskerk-amsterdam-1-1000.stl` is 55,38 × 62,91 × 48,81 mm met een vlakke bodem. Manifold meldt één gesloten lichaam met genus 0 en 5.076 driehoeken. De geometrische controle geeft geen neerwaartse vlakken steiler dan 45° boven de bodem.
- Reproduceer vanuit de repo met `node scripts/generate-vredeskerk-amsterdam.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.34989/4.88996/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
