# Nicolaaskerk (Baarn)

De rooms-katholieke Nicolaaskerk aan de Kerkstraat 19 is een gemeentelijk monument. De driebeukige neogotische hallenkerk werd in 1904 gebouwd naar ontwerp van W.G. Welsing en in 1905 gewijd. De brede vierkante toren rechts van de voorgevel is onvoltooid gebleven. Links staat de smallere achtkante toren met leien spits.

## Inmeting en modelopbouw

- RD-oorsprong `[148672, 469559]`. De lokale x-as draait 74,65° vanaf RD-oost en loopt van de voorgevel naar het koor.
- Het model vervangt BAG-pand `0308100000010022`, inclusief de dagkapel en het Trefpunt binnen dit pand. De grondcontour van het pand meet 1.378,70 m². De modeldoorsnede bij de basis bedekt daarvan 1.374,92 m². Deze doorsnede overlapt geen aangrenzend BAG-pand.
- De AHN6-rasters bevatten op deze plek geen hoogtewaarden. AHN5 levert de grondhoogte van 4,09 m NAP en een nokhoogte van circa 24,9 m NAP voor het middenschip. De lagere zijbeuken hebben nokken rond 22,2 m NAP. De licht hellende afdekking van de vierkante geveltoren ligt rond 21,6 m NAP.
- De naaldspits is in AHN4 tot 31,07 m NAP meetbaar. Met de zichtbare kegelvorm op de gevelbeelden is de modelspits doorgetrokken tot 31,52 m NAP. De hoogste retour van die spits in AHN5 bedraagt hier 24,81 m NAP. Het ontwerp voor de nooit voltooide vierkante toren is geraadpleegd als historische context.
- De drie kappen, de schildvlakken van het koor en zijbeuken en het zadeldak van het Trefpunt volgen de gemeten dakvlakken. Het model heeft de herkenbare gevelnissen, spitsboogvensters, steunberen en dakkapellen aan de zuidelijke zijbeuk. De vensters en galmgaten zijn als ondiep reliëf uitgevoerd.
- Geschat zijn het uiteinde van de naaldspits boven de hoogste AHN4-retour, de exacte ramen en dakkapellen, details van de steunberen en enkele aansluitingen van het Trefpunt en de lage bouwdelen. Windhaan, maaswerk en andere fijne ornamenten zijn vanwege hun geringe doorsnede weggelaten.

## Controle

Vier renders vanuit NO, ZO, ZW en NW zijn vergeleken met de PDOK-reconstructie zoals geladen door de webshop en met schuine gevelbeelden. De noordelijke lage volumes en het koor zijn aanvullend gecontroleerd met de actuele PDOK-luchtfoto. De foto's van de zuid- en voorzijde tonen de diepe spitsboogvensters, de kleine dakkapellen en de verschillende torens.

Het model bestaat uit één gesloten lichaam met genus 0 en 2.316 driehoeken. De controle op neerwaartse vlakken boven de vlakke basis vond geen vlakken waarvoor steun nodig is. Op 1:1000 meet de STL circa 54,9 × 44,0 × 28,1 mm.

```powershell
node scripts/generate-nicolaaskerk-baarn.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.21409/5.29462/200/1x1/0)

## Bronnen

- Gemeente Baarn, gemeentelijke monumentenlijst. [Monumenten in Baarn](https://www.baarn.nl/monumenten-in-baarn)
- Parochie, huidig exterieur, torens en kerkelijke bouwdelen. [Exterieur](https://parochienet.nl/nicbaarn/index.php?Nav=44), [dagkapel en Trefpunt](https://parochienet.nl/nicbaarn/index.php?Nav=2)
- Bouwgeschiedenis en opmeting van de onvoltooide vierkante toren. [Architektenburo Groenesteijn](https://www.groenesteijn.nl/st-nicolaas/)
- Schuine gevelbeelden, waaronder de foto's van André van Dijk uit 2011. [Reliwiki](https://www.reliwiki.nl/index.php/Baarn,_Kerkstraat_19_-_Nicolaas), [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Heilige_Nicolaaskerk_(Baarn))
- Omtrek, hoogte en dakvlakken. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0308100000010022), [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
