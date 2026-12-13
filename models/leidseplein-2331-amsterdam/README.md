# Hirschgebouw (Amsterdam)

De acht bogen aan het plein volgen de gemeten penanten. De afgeronde hoek draagt een geribde koepel met open lantaarn. Achter de kroonlijst liggen het lichthof en de lagere achtervleugel.

## Plaats en opbouw

Het model vervangt `NL.IMBAG.Pand.0363100012165488`. Het nulpunt is RD (120619.32, 486278.55) op maaiveld (circa NAP 1.763 m). De generator werkt in lokale gevelassen en draait de geometrie -142.84° om de verticale as. Na export wijst X naar het oosten en Y naar het noorden. De meetpunten voor de kaart zijn behouden. Het hoogste punt ligt op 39.22 m boven het lokale peil. De voet steekt 0,55 m in de ondergrond.

## Aannames en weggelaten onderdelen

De galerijbogen zijn diepe nissen. De achterliggende puien, het glas van de koepel en de binnenruimte van de passage zijn dicht gehouden. De ribben en de open lantaarn zijn verdikt. Glas, raamroeden, opschriften en interieur zijn niet afzonderlijk uitgevoerd. Raamdiepten en de profilering van de lijsten zijn geschat voor schaal 1:1000. De schuine dagkanten beperken de overhang.

## Bestanden en controle

Voer `node scripts/generate-leidseplein-2331-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt de lokale bouwstenen uit `amsterdam-gevels.mjs` en `efteling-kit.mjs`. De invoer bestaat uit vaste maten. De uitvoer is offline reproduceerbaar.

- [Kaartmodel](leidseplein-2331-amsterdam.glb), [catalogus en bronlinks](leidseplein-2331-amsterdam.json) en [printbestand](leidseplein-2331-amsterdam-1-1000.stl).
- Op schaal 1:1000 meet de STL 74,1 × 72,5 × 39,8 mm. De geometrie telt 18776 driehoeken en vormt één gesloten volume met genus 3. Manifold geeft `NoError`.
- De grondcontour is op de luchtfoto gecontroleerd. De vier schuine aanzichten zijn vergeleken met het vorige landmark en de PDOK-reconstructie. De straatbeelden tonen de bereikbare gevels.
- Beide exports zijn gecontroleerd op gesloten randen en overhang tot 45° ten opzichte van de verticale as. Twee runs leverden bytegelijke bestanden. Bambu Studio heeft de STL gesneden.

## Bronnen

Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De reconstructie gebruikt de BAG-contour, het AHN voor de hoogtes en de PDOK-luchtfoto voor de dakvormen. Panoramafoto’s van de gemeente Amsterdam dienden als visuele referentie.
