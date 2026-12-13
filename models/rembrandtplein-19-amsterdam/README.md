# Rembrandtplein 19 (Amsterdam)

De voorbouw krijgt een lage luifel met daarachter drie brede venstervakken en een extra verdieping op de hoek. Langs de zijstraat lopen de ramen door tot aan de versmalling.

## Plaats en opbouw

Het model vervangt `NL.IMBAG.Pand.0363100012171126`. Het nulpunt is RD (121613.44, 486632.14) op maaiveld (circa NAP 1.032 m). De generator werkt in lokale gevelassen en draait de geometrie 3.8° om de verticale as. Na export wijst X naar het oosten en Y naar het noorden. De meetpunten voor de kaart zijn behouden. Het hoogste punt ligt op 26.86 m boven het lokale peil. De voet steekt 0,55 m in de ondergrond.

## Aannames en weggelaten onderdelen

De detaillering van de zijstraat is deels geschat wegens beperkt zicht. De plint en de luifel zijn verkort. De gemeenschappelijke wand aan de andere zijde blijft blind. Glas, raamroeden, opschriften en interieur zijn niet afzonderlijk uitgevoerd. Raamdiepten en de profilering van de lijsten zijn geschat voor schaal 1:1000. De schuine dagkanten beperken de overhang.

## Bestanden en controle

Voer `node scripts/generate-rembrandtplein-19-amsterdam.mjs` uit vanuit de hoofdmap. De generator gebruikt de lokale bouwstenen uit `amsterdam-gevels.mjs` en `efteling-kit.mjs`. De invoer bestaat uit vaste maten. De uitvoer is offline reproduceerbaar.

- [Kaartmodel](rembrandtplein-19-amsterdam.glb), [catalogus en bronlinks](rembrandtplein-19-amsterdam.json) en [printbestand](rembrandtplein-19-amsterdam-1-1000.stl).
- Op schaal 1:1000 meet de STL 20,8 × 39,3 × 27,4 mm. De geometrie telt 2926 driehoeken en vormt één gesloten volume met genus 0. Manifold geeft `NoError`.
- De grondcontour is op de luchtfoto gecontroleerd. De vier schuine aanzichten zijn vergeleken met het vorige landmark en de PDOK-reconstructie. De straatbeelden tonen de bereikbare gevels.
- Beide exports zijn gecontroleerd op gesloten randen en overhang tot 45° ten opzichte van de verticale as. Twee runs leverden bytegelijke bestanden. Bambu Studio heeft de STL gesneden.

## Bronnen

Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De reconstructie gebruikt de BAG-contour, het AHN voor de hoogtes en de PDOK-luchtfoto voor de dakvormen. Panoramafoto’s van de gemeente Amsterdam dienden als visuele referentie.
