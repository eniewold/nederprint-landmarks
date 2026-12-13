# Gerzon (Amsterdam)

De scherpe winkelhoek verbindt twee reeksen etalages en hoge boogramen. De achterbouw volgt de schuine perceelsrand en heeft een lager dak met een eigen lichtkap.

## Plaats en opbouw

Het model vervangt `NL.IMBAG.Pand.0363100012165121`. Het nulpunt is RD (121232.76, 487115.66) op maaiveld (circa NAP 1.466 m). De generator werkt in lokale gevelassen en draait de geometrie 72.7° om de verticale as. Na export wijst X naar het oosten en Y naar het noorden. De meetpunten voor de kaart zijn behouden. Het hoogste punt ligt op 26.51 m boven het lokale peil. De voet steekt 0,55 m in de ondergrond.

## Aannames en weggelaten onderdelen

De ritmiek van beide winkelgevels is doorgezet tot vlak bij de scherpe hoek. De hoek zelf is massief gehouden. De afmetingen van de lichtkap en de achterste geveldelen zijn geschat. Glas, raamroeden, opschriften en interieur zijn niet afzonderlijk uitgevoerd. Raamdiepten en de profilering van de lijsten zijn geschat voor schaal 1:1000. De schuine dagkanten beperken de overhang.

## Bestanden en controle

Voer `node scripts/generate-kalverstraat-6672-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt de lokale bouwstenen uit `amsterdam-gevels.mjs` en `efteling-kit.mjs`. De invoer bestaat uit vaste maten. De uitvoer is offline reproduceerbaar.

- [Kaartmodel](kalverstraat-6672-amsterdam.glb), [catalogus en bronlinks](kalverstraat-6672-amsterdam.json) en [printbestand](kalverstraat-6672-amsterdam-1-1000.stl).
- Op schaal 1:1000 meet de STL 58,8 × 44,2 × 27,1 mm. De geometrie telt 9320 driehoeken en vormt één gesloten volume met genus 0. Manifold geeft `NoError`.
- De grondcontour is op de luchtfoto gecontroleerd. De vier schuine aanzichten zijn vergeleken met het vorige landmark en de PDOK-reconstructie. De straatbeelden tonen de bereikbare gevels.
- Beide exports zijn gecontroleerd op gesloten randen en overhang tot 45° ten opzichte van de verticale as. Twee runs leverden bytegelijke bestanden. Bambu Studio heeft de STL gesneden.

## Bronnen

Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De reconstructie gebruikt de BAG-contour, het AHN voor de hoogtes en de PDOK-luchtfoto voor de dakvormen. Panoramafoto’s van de gemeente Amsterdam dienden als visuele referentie.
