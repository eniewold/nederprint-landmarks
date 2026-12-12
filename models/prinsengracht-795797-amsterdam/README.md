# Prinsengracht 795–797 (Amsterdam)

## Model en ligging

Eén BAG-pand omvat de drieassige hoge gevel links en de smalle gevel met erker rechts. Beide delen zijn samengevoegd tot één printbaar geheel. De oorsprong is de linker gevelhoek in RD (120981,95 m, 486254,67 m). X loopt schuin naar het zuidoosten langs de gracht. Y wijst het perceel in. De grondpunten liggen op de kade. De voet zakt 0,55 m in het terrein.

- Links liggen vier verdiepingen onder een hoge kroonlijst op vier consoles. De langskap loopt op tot circa 15,6 m, met een afgeplat voorste deel, een schoorsteen en een langgerekte dakopbouw op het rechter dakvlak.
- Rechts heeft het smalle huis twee vensterassen, een erker met een breed vensterveld en een lagere, vrijwel vlakke kap op circa 11,8 m. Aan de achterzijde ligt een uitbouw met een laag dak op circa 2,85 m.
- De erker krijgt op 1:1000 een schuine onderzijde en de hijsbalken zijn teruggebracht tot een korte aanzet op de geveltop. De geleding van de achterramen is geschat. Raamroeden en fijn houtsnijwerk zijn weggelaten.

## Genereren en controleren

Draai vanuit de repository `node scripts/generate-prinsengracht-795797-amsterdam.mjs`. Het script schrijft `prinsengracht-795797-amsterdam.json`, `prinsengracht-795797-amsterdam.glb` en `prinsengracht-795797-amsterdam-1-1000.stl`. De invoer is offline en in meters. Andere uitvoermap en schaal zijn instelbaar met `--out` en `--scale`.

De voet overlapt 141,81 van de 142,16 m² van de BAG- en BGT-contour. Vier schuine GLB-aanzichten zijn gecontroleerd tegen het PDOK-volume en de voorgevelbeelden. GLB en STL vormen elk één gesloten geheel van 958 driehoeken. Alle 1.437 randen komen tweemaal voor. Er zijn geen nulvlakken of overhangen boven 45° uit het lood. Het STL meet op 1:1000 circa 9,1 × 18,9 × 17,1 mm en is succesvol gesliced in Bambu Studio met een laaghoogte van 0,2 mm.

## Bronnen

- BAG en BGT via PDOK, pand 0363100012167602. De catalogus bevat de volledige aanvragen.
- [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012167602), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor nok, dakschilden en opbouw.
- Gemeente Amsterdam, open panoramabeelden uit juni 2025 (CC0), met [beide gevels](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02627/equirectangular/panorama_4000.jpg) en het [schuine aanzicht van erker en consoles](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02628/equirectangular/panorama_4000.jpg).
