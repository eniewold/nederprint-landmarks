import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Michaëlkerk Woudsend (Merkstrjitte 11 / Midstrjitte 46, gemeente Súdwest-Fryslân), rijksmonument 506129. Schuilkerk
// van 1792 (Abraham Bruinsma) als schuurkerk onder één schilddak met aan de oostkant (Midstrjitte) de aangebouwde pastorie die
// zich als woonhuis voordoet; in 1933 (H. van der Bijl) aan de westkant (Merkstrjitte) verlengd met een topgevel en een
// middentoren met portaal, vier wimpergen en een leien naaldspits. Alles is één BAG-pand: 0683100000293713.
// Stelsel: u langs de nok naar de pastorie (RD -22,4°, uit de nok in AHN en 3D BAG en beide langsmuren in de BAG), v naar het
// noordnoordoosten, u = 0 / v = 0 op RD 171214,0 / 550708,5 (op de noklijn); z boven NAP +0,45, het laagste maaiveld rond de
// kerk (AHN-DTM: Merkstrjitte en noordkant 0,44..0,5, zuidkant 0,8..1,7, Midstrjitte 1,8), waarop de maaiveldpunten de kerk zetten.
const slug='sint-michaelkerk-woudsend',B=-.3,NAP=.45,O=[171214.0,550708.5],axis=[.92455,-.38107];
const nap=z=>z-NAP;
// Dakvlakken als z_NAP <= a u + b v + c.
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-(c-NAP)/n)}return s};
const zr=(planes,u,v)=>Math.min(...planes.map(([a,b,c])=>a*u+b*v+c))-NAP;

// Kerk en pastorie (BAG, linksom): zuidmuur v -4,04 van de westgevel (u -14,8) tot de pastorie, die tot de schuine oostgevel
// aan de Midstrjitte (u 17,2..16,9) doorloopt; noordmuur van het schip v 4,26, de pastorie springt vanaf u 8,22 0,7 m naar het
// noorden uit (v 4,95). Schilddak: nok NAP +11,47 op v 0,05 (AHN 11,42..11,53, 3D BAG 11,44..11,46), beide dakvlakken 50,4°
// (AHN-vlakfit 50,0 en 50,8°, 3D BAG 49,5 en 51,1°), het oostelijke schild 50,7° met de voet op de oostgevel (AHN 6,6 op u 17,
// 3D BAG 48,7°), de goten rondom NAP +6,3 (AHN), aan de noordkant van de bredere pastorie 5,6 (3D BAG). Aan de westkant de
// topgevel van 1933 met een afdekking 0,3 m boven het dak.
const PLANES=[[0,1.21,11.41],[0,-1.21,11.53],[-1.22,0,27.33]];
const SW=[-14.8,-4.04],S1=[8.56,-4.06],S2=[12.19,-4.02],SE=[17.23,-3.84],NE=[16.87,4.95],N2=[8.22,4.95],N1=[8.22,4.26],NW=[-14.8,4.26];
const MAIN=[SW,S1,S2,SE,NE,N2,N1,NW];
const main=roofed(MAIN,PLANES);
// Goten op klossen: 0,45 m overstek met een kraag van 48° eronder, langs de langsgevels en het oostschild (niet langs de topgevel).
const eave=([a0,a1],[b0,b1],planes,{d=.45,e0=.45,e1=.45}={})=>{const L=Math.hypot(b0-a0,b1-a1),t=[(b0-a0)/L,(b1-a1)/L],n=[t[1],-t[0]],p=[];
  for(const [x0,y0] of [[a0-t[0]*e0,a1-t[1]*e0],[b0+t[0]*e1,b1+t[1]*e1]]){const x=x0-n[0]*.05,y=y0-n[1]*.05,zi=zr(planes,x,y),xo=x0+n[0]*d,yo=y0+n[1]*d,zo=zr(planes,xo,yo);
    p.push([x,y,zi-1.2],[x,y,zi],[xo,yo,zo],[xo,yo,zo-.15])}return hull(p)};
const eaves=[eave(SW,S1,PLANES,{e0:0}),eave(S2,SE,PLANES),eave(SE,NE,PLANES),eave(NE,N2,PLANES,{e1:0}),eave(N1,NW,PLANES,{e0:0,e1:0})];
// Topgevel (1933): afdekking van 0,5 m breed en 0,3 m boven het dak, 0,1 m voor de gevel, over de goten heen.
const coping=roofed(rect(-14.9,-4.49,-14.4,4.71),PLANES.map(([a,b,c])=>[a,b,c+.3])).subtract(roofed(rect(-15,-5,-14.3,5),PLANES.map(([a,b,c])=>[a,b,c-1.3])));

// Portaal met deur aan de zuidkant tussen schip en pastorie (BAG u 8,56..12,19 tot v -5,47): het zuidelijke dakvlak loopt
// erover door tot de goot op NAP +4,8 (3D BAG 4,65..4,84, AHN 4,6..5,6); boven de deur een houten topgeveltje met de nok
// dwars op het schip op NAP +6,3 (foto 1992 uit het zuidoosten, op de goothoogte van de pastorie).
const PORCH=rect(8.56,-5.47,12.19,-4.0);
const porch=roofed(PORCH,PLANES);
const porchEave=eave([8.56,-5.47],[12.19,-5.47],PLANES,{d:.3,e0:.3,e1:0});
const porchGable=roofed(rect(10.6,-5.6,12.19,-3.6),[[1.9,0,6.3-1.9*11.4],[-1.9,0,6.3+1.9*11.4]]);

// Dakkapel op het noordelijke dakvlak van de pastorie (AHN: vlakke kap op NAP +7,3..7,4 boven u 8,5..12,3, luchtfoto).
const dormer=prism(rect(8.6,3.25,12.3,4.95),nap(5.3),nap(7.4));
// Schoorsteen op de nok (AHN-DSM 12,0 op u 5,0; foto's uit noord en zuidoost).
const chimney=prism(rect(4.55,-.65,5.45,.25),nap(10.5),nap(12.25));
// Lisenen op de naad van 1792 en 1933 in beide langsgevels (foto 1992 uit het noorden).
const lisenes=[prism(rect(-9.1,-4.34,-8.5,-3.9),B,nap(5.0)),prism(rect(-9.1,4.1,-8.5,4.56),B,nap(5.0))];

// Toren (1933, BAG: 0,3 m voor de topgevel, 3,2 m breed): schacht tot de waterlijst op NAP +12,0, klokkenverdieping met twee
// galmgaten per zijde, kroonlijst op NAP +15,6 (0,3 m uitkragend op een kraag van 45°), vier wimpergen tot NAP +17,6 (AHN
// 16,3..17,4 op de gevelmidden) en een achtzijdige leien spits tot NAP +23,3 (AHN-DSM 22,8 op 0,3 m van de top). Hoogtes
// van de waterlijst, kroonlijst en wimpergen uit de foto's, geschaald tussen maaiveld en spits.
const TU0=-15.14,TU1=-11.94,TV0=-1.49,TV1=1.71,TC=[(TU0+TU1)/2,(TV0+TV1)/2];
const trect=d=>rect(TU0+d,TV0+d,TU1-d,TV1-d);
const ring=(d,z)=>trect(d).map(([u,v])=>[u,v,z]);
const WL=nap(12.0),KL=nap(15.6),WP=nap(17.6),SP=nap(23.3);
const tower=union([prism(trect(0),B,WL-.15),hull([...ring(0,WL-.27),...ring(-.12,WL-.15)]),prism(trect(-.12),WL-.15,WL),prism(trect(0),WL-.01,KL-.3),
  hull([...ring(0,KL-.6),...ring(-.3,KL-.3)]),prism(trect(-.3),KL-.31,KL)]);
const k=(WP-KL)/1.9;
const wimpergen=union([roofed(trect(-.3),[[k,0,WP+NAP-k*TC[0]],[-k,0,WP+NAP+k*TC[0]]],50).trimByPlane([0,0,1],KL-.31),
  roofed(trect(-.3),[[0,k,WP+NAP-k*TC[1]],[0,-k,WP+NAP+k*TC[1]]],50).trimByPlane([0,0,1],KL-.31)]);
const SR=1.3/Math.cos(Math.PI/8),spireBase=[];for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;spireBase.push([TC[0]+SR*Math.cos(a),TC[1]+SR*Math.sin(a),KL])}
const spire=hull([...spireBase,[TC[0],TC[1],SP]]);

let solid=union([main,...eaves,coping,porch,porchEave,porchGable,dormer,chimney,...lisenes,tower,wimpergen,spire]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP, spitse top (rondbogen als spitse nis).
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.5,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const diamond=(c,n,s,z,depth=.3)=>{const t=[-n[1],n[0]],pts=[];z=nap(z);for(const dd of [-.5,depth])for(const [a,b] of [[-s,0],[s,0],[0,-s],[0,s]])pts.push([c[0]+t[0]*a-n[0]*dd,c[1]+t[1]*a-n[1]*dd,z+b]);return hull(pts)};
const cuts=[];
// Langsgevels: in de verlenging van 1933 een hoog venstertje boven een oculus (als nis) en een groot rondboogvenster, in het
// schip van 1792 rondboogvensters op gelijke afstand en aan de zuidkant een groter venster bij het altaar (foto's 1992..2024;
// posities geschat op de foto's).
for(const [v,n] of [[-4.04,[0,-1]],[4.26,[0,1]]]){
  cuts.push(niche([-12.7,v],n,1.1,4.4,5.6),niche([-12.7,v],n,.8,2.6,3.5),niche([-10.4,v],n,1.7,2.3,5.6));
  for(const u of (v<0?[-7.0,-4.3,-1.6,1.1]:[-6.5,-3.5,-.5,2.5]))cuts.push(niche([u,v],n,1.3,2.7,5.4));
}
cuts.push(niche([4.8,-4.04],[0,-1],1.7,2.3,5.6));
// Pastorie: drie vensters in de oostgevel aan de Midstrjitte, venster in de dakkapel; portaal met deur en venster.
const EF=[(SE[0]+NE[0])/2,(SE[1]+NE[1])/2],en=[.9992,.0409];
for(const s of [-2.4,0,2.4])cuts.push(niche([EF[0]-.0409*s,EF[1]+.9992*s],en,1.0,2.4,4.9));
cuts.push(niche([10.45,4.95],[0,1],1.5,5.85,7.1,.3));
cuts.push(niche([11.4,-5.47],[0,-1],1.0,1.75,3.9,.4),niche([9.4,-5.47],[0,-1],1.1,2.6,3.9,.3));
// Toren: deur in de westgevel met twee hoge vensters en een ruitvenster erboven, ruitvensters in de zijgevels, twee galmgaten
// per zijde; in de topgevel naast de toren een paar smalle vensters (als één nis).
cuts.push(niche([TU0,TC[1]],[-1,0],1.3,1.5,4.1,.5));
for(const s of [-.45,.45])cuts.push(niche([TU0,TC[1]+s],[-1,0],.6,6.2,9.2,.3));
cuts.push(diamond([TU0,TC[1]],[-1,0],.45,11.0),diamond([TC[0],TV0],[0,-1],.45,10.9),diamond([TC[0],TV1],[0,1],.45,10.9));
for(const s of [-.45,.45])cuts.push(niche([TU0,TC[1]+s],[-1,0],.6,12.5,15.0,.3),niche([TU1,TC[1]+s],[1,0],.6,12.5,15.0,.3),
  niche([TC[0]+s,TV0],[0,-1],.6,12.5,15.0,.3),niche([TC[0]+s,TV1],[0,1],.6,12.5,15.0,.3));
cuts.push(niche([-14.8,-2.6],[-1,0],.9,1.7,3.6,.3),niche([-14.8,2.8],[-1,0],.9,1.7,3.6,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveldpunten 0,7..0,8 m buiten de muren: langs beide langsgevels, voor de toren en aan de Midstrjitte. Het laagste punt
// (Merkstrjitte, NAP +0,45) zet de kerk; naar het oosten loopt het maaiveld 1,35 m op en verdwijnt de voet in het terrein.
const groundSamplePoints=[[-12,5.0],[-6,5.0],[0,5.0],[5,5.0],[-12,-4.8],[-6,-4.8],[0,-4.8],[5,-4.8],[-15.9,-3],[-15.9,3],[17.9,-1.5],[17.7,3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Michaëlkerk Woudsend',origin:O,xAxis:axis,groundOffsetMetres:.15,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0683100000293713'],
  description:'Sint-Michaëlkerk (schuilkerk 1792, verlengd met toren 1933) in Woudsend: schuurkerk en pastorie onder één schilddak met goten op klossen, portaal met houten topgeveltje, dakkapel en schoorsteen, lisenen op de naad van 1933, rondboogvensters als nissen; westelijke topgevel met middentoren met waterlijst, galmgaten, vier wimpergen en achtzijdige naaldspits; X langs de nok naar de pastorie (oostzuidoost), Y naar het noordnoordoosten, oorsprong op RD 171214,0, 550708,5 op de noklijn, z = 0 op NAP +0,45.',
  realWorld:{groundNapM:NAP,groundEastNapM:1.8,ridgeNapM:11.47,eavesNapM:6.3,roofPitchDeg:50.4,porchEavesNapM:4.8,dormerNapM:7.4,chimneyNapM:12.25,
    towerLedgeNapM:12.0,towerCorniceNapM:15.6,gablePeaksNapM:17.6,spirePeakNapM:23.3,churchM:[32.0,8.3],pastorieM:[8.9,8.9],towerM:[3.2,3.2],
    built:'schuilkerk 1792 (Abraham Bruinsma), verlenging met toren 1933 (H. van der Bijl)',bagBouwjaar:1800,rijksmonument:506129},
  sources:['https://www.reliwiki.nl/index.php/Woudsend,_Midstrjitte_46_-_Micha%C3%ABl','https://monumentenregister.cultureelerfgoed.nl/monumenten/506129',
    'https://commons.wikimedia.org/wiki/Category:Sint-Micha%C3%ABlkerk,_Woudsend','https://www.openstreetmap.org/way/288242268',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0683100000293713','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
