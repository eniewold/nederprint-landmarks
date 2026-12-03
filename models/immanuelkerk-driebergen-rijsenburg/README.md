# Immanuëlkerk (Driebergen-Rijsenburg)

De Immanuëlkerk aan de Engweg 30–32 werd in 1888 gebouwd naar ontwerp van E.G. Wentink. De neorenaissancekerk is een gemeentelijk monument. De hal werd in 1937 naar het zuidwesten uitgebreid. Aan de achterzijde kwam later een zalencomplex.

## Inmeting en modelopbouw

- RD-oorsprong `[147816, 451249]`. De lokale x-as draait −140,35° vanaf RD-oost en loopt van de voorgevel naar de achteruitbreiding.
- Het model vervangt kerk- en torenpand `1581100000000528` van 815,20 m². De horizontale modeldoorsnede bij de basis bedekt daarvan 812,27 m². De naastgelegen chaletpastorie aan Engweg 28 heeft een eigen BAG-ID, `1581100000014602`, en overlapt de modeldoorsnede niet.
- AHN6 bevat op deze plek lege hoogterasters. AHN5 levert de grondhoogte van 4,96 m NAP, een nokhoogte van circa 15,45 m NAP voor de oorspronkelijke zaal en circa 17,47 m NAP voor de hogere dwarskap. Het platte dak van de achterbouw ligt rond 8,86 m NAP.
- AHN4 geeft een hoogte van 27,227 m NAP voor het spitsuiteinde. AHN5 geeft op die smalle spits slechts tot 24,585 m NAP meetpunten. De modelspits eindigt op 27,28 m NAP. De vierkante torenschacht, de overgangskap en de achtkante lantaarn volgen de gevelbeelden en de meetpunten.
- De hoofdzaal, het dwarsvolume, de afzonderlijke achterkappen, de platte aanbouw, de schoorsteen en de dakventilatiekap volgen de gemeten dakvlakken. De rondboogvensters, steunberen en lantaarnopeningen volgen de gevelbeelden en zijn op printschaal als ondiep reliëf uitgevoerd.
- Geschat zijn de exacte profielen van de lantaarn, haar kap en de raam- en deurnissen, details van de steunberen en enkele aansluitingen van de lagere volumes. De fijne hoekblokken, glasroeden en bekroning zijn vereenvoudigd of weggelaten vanwege hun geringe doorsnede.

## Controle

Vier renders vanuit NO, ZO, ZW en NW zijn vergeleken met de PDOK-reconstructie zoals geladen door de webshop en met schuine gevelbeelden. De foto’s vanuit de Engweg bevestigen de lantaarn, de rondboogvensters en de dakventilatiekap. Het achteraanzicht en de luchtfoto geven de achterbouw, de dwarskap en de schoorsteen weer.

Het model bestaat uit één gesloten lichaam met genus 0 en 1.584 driehoeken. De controle op neerwaartse vlakken boven de vlakke basis vond geen vlakken waarvoor steun nodig is. Op 1:1000 meet de STL circa 38,1 × 26,3 × 23,0 mm.

```powershell
node scripts/generate-immanuelkerk-driebergen-rijsenburg.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.04951/5.28248/200/1x1/0)

## Bronnen

- Gemeente Utrechtse Heuvelrug, bouwjaar, architect, monumentstatus en uitbreiding. [Kerkenvisie, paspoort Immanuëlkerk](https://cuatro.sim-cdn.nl/heuvelrug/uploads/kerkenvisie_gemeente_utrechtse_heuvelrug_een_verkenning_naar_de_gebedshuizen_en_de_toekomstverwachtingen_januari_2025.pdf?cb=vvMqQHOU#page=46)
- Uitbreiding en latere verbouwingen. [Open Monumentendag](https://www.openmonumentendag.nl/wp-content/uploads/2023/08/3-Fiets-en-Wandelroutes-OMD-Driebergen-Rijsenburg-2025.pdf#page=22)
- Kerkelijke locatie. [Christelijke Gereformeerde Kerken](https://cgk.nl/gemeenten/driebergen/)
- Schuine gevelbeelden, waaronder RCE 20002476. [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Immanuelkerk_(Driebergen-Rijsenburg)), [Reliwiki](https://www.reliwiki.nl/index.php/Driebergen-Rijsenburg,_Engweg_30_-_Immanu%C3%ABlkerk)
- Pandgrenzen, hoogten en luchtfoto. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1581100000000528), [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
