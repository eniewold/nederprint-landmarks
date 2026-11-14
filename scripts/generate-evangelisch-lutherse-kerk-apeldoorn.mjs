import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Evangelisch-Lutherse Kerk Apeldoorn (Professor Röntgenstraat 9), gemeentelijk monument: kleine neogotische zaalkerk uit
// 1896-1897 met een middentoren in de voorgevel. Toren met een wit omlijst spitsboogportaal onder een wimperg, twee
// geledingen gekoppelde spitsboogvensters, galmgaten en een witte kroonlijst met een geknikte spits (flauwe voet, steile naald).
// Naast de toren links een veelhoekig traptorentje met een tentdak en rechts een portaaltje met kruisende zadeldaken. Schip van
// 8,9 m breed onder een zadeldak van 53° met zes hoge spitsboogvensters per zijde; achter het schip een veelhoekige uitbouw met
// schilddak en lage platte aanbouwen (zalen) die bij hetzelfde BAG-pand horen (bouwjaar 1896).
// Stelsel: u langs de nok van voor (toren, zuidzuidoost) naar achter (noordnoordwest), 117,3° linksom van RD-oost; v 90° linksom
// (westzuidwest); u = 0 / v = 0 op RD 193880,00 / 470240,37 (voorkant van de nok in de 3D BAG); z boven NAP +17,2 (AHN-DTM
// voor de toren 17,1..17,2, langs het schip 17,3..17,5, achter 17,6; 3D BAG-maaiveld 17,07).
const slug='evangelisch-lutherse-kerk-apeldoorn',B=-.3,NAP=17.2,O=[193880.00,470240.37],axis=[-0.45834,0.88878];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>+(z-NAP).toFixed(3);
// Dakvlak dat vanaf de lijn p→q (veelhoek linksom) met helling k naar binnen oploopt vanaf hoogte z0.
const edgePlane=([pu,pv],[qu,qv],k,z0)=>{const l=Math.hypot(qu-pu,qv-pv),mu=-(qv-pv)/l,mv=(qu-pu)/l;return [k*mu,k*mv,z0-k*(mu*pu+mv*pv)]};

// Schip (BAG: voorgevel u -1,3, achtergevel u 15,4, zijgevels v -4,4 / +4,5). AHN-DSM: nok NAP +31,2 op v 0 (beide vlakken
// gefit, rms 0,05 m), helling 1,34 (53,2°) aan beide zijden, dus goot NAP +25,25 op de zijgevels.
const UF=-1.3,UR=15.4,VW=4.45,RZ=nap(31.2),S=1.34,EZ=RZ-S*VW;
const nave=roofed(rect(UF,-VW,UR,VW),[[0,S,RZ],[0,-S,RZ]]);
// Witte gevellijst op de voortopgevel: 0,9 m dik, 0,3 m boven het dakvlak.
const coping=roofed(rect(UF,-VW,UF+.9,VW),[[0,S,RZ+.3],[0,-S,RZ+.3]]).subtract(prism(rect(UF-1,-VW-1,UF+2,VW+1),B,EZ-.4));
// Gootlijst: kraag van 45° tot 0,3 m buiten de zijgevels.
const kraag=(a,b,n,z)=>{const pts=[];for(const p of [a,b]){pts.push([p[0],p[1],z-.9],[p[0]-n[0]*.3,p[1]-n[1]*.3,z-.6],[p[0]+n[0]*.3,p[1]+n[1]*.3,z-.3],[p[0]+n[0]*.3,p[1]+n[1]*.3,z-.05],[p[0]-n[0]*.3,p[1]-n[1]*.3,z-.05])}return hull(pts)};
const gutters=[kraag([UF-.1,VW],[UR+.1,VW],[0,1],EZ),kraag([UF-.1,-VW],[UR+.1,-VW],[0,-1],EZ)];
// Lisenen op de hoeken van de voorgevel (foto's): 0,9 m breed, 0,3 m voor de zijgevel, tot onder de gootlijst.
const lisenes=[prism(rect(UF,VW-.1,UF+.9,VW+.3),B,EZ-.9),prism(rect(UF,-VW-.3,UF+.9,-VW+.1),B,EZ-.9),
  prism(rect(UR-.9,VW-.1,UR,VW+.3),B,EZ-.9),prism(rect(UR-.9,-VW-.3,UR,-VW+.1),B,EZ-.9)];

// Toren (BAG: voorgevel u -4,0, zijgevels v -1,6 / +1,8; AHN-DSM: kroonlijst tot u -0,1, top van de spits op u -2,0 v 0,1):
// romp u -4,0..-0,3, kroonlijst NAP +33,0 (AHN-DSM 32,9..33,15 langs de rand, 3D BAG 32,7..33,1) op een kraag van 45° met
// 0,35 m overstek. Geknikte spits: een flauwe voet van 46° van de kroonlijst tot een achtkant van 1,05 m straal op NAP +34,2,
// daarboven een achtkante naald tot NAP +39,0 (AHN-DSM 38,3 in de hoogste cel van 0,5 m; windvaan weggelaten).
const TU0=-4.0,TU1=-.3,TV0=-1.6,TV1=1.8,TC=[(TU0+TU1)/2,(TV0+TV1)/2],ZE=nap(33.0),ZS=nap(34.2),ZT=nap(39.0),RN=1.05,OV=.35;
const ring=(r,z)=>r.map(([u,v])=>[u,v,z]);
const shaft=rect(TU0,TV0,TU1,TV1),wide=rect(TU0-OV,TV0-OV,TU1+OV,TV1+OV);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [TC[0]+r*Math.cos(a),TC[1]+r*Math.sin(a),z]});
const tower=union([prism(shaft,B,ZE-.5),hull([...ring(shaft,ZE-.51),...ring(wide,ZE-.15)]),prism(wide,ZE-.16,ZE),
  hull([...ring(wide,ZE-.01),...oct(RN,ZS)]),hull([...oct(RN,ZS-.01),[TC[0],TC[1],ZT]])]);
// Portaal (BAG: 0,2 m voor de torengevel, v -1,13..1,31): witte omlijsting tot 4,6 m met een wimperg tot 6,6 m (foto's).
const PV0=-1.13,PV1=1.31,PVM=(PV0+PV1)/2;
const portal=hull([[TU0-.2,PV0,B],[TU0+.1,PV0,B],[TU0-.2,PV1,B],[TU0+.1,PV1,B],[TU0-.2,PV0,4.6],[TU0+.1,PV0,4.6],[TU0-.2,PV1,4.6],[TU0+.1,PV1,4.6],[TU0-.2,PVM,6.6],[TU0+.1,PVM,6.6]]);

// Portaaltje rechts van de toren (BAG u -3,25..-1,3, v -3,85..-1,6): muren tot 5,9 m, kruisende zadeldaken van 60° met
// topgevels naar voren en opzij (foto's; 3D BAG-dakvlak 5,5..8,6 m).
const KU0=-3.25,KU1=-1.2,KV0=-3.85,KV1=-1.5,KB=5.9,KS=1.7,KVM=-2.7,KUM=(KU0+KU1)/2;
const bayFoot=rect(KU0,KV0,KU1,KV1),KR1=KB+KS*(KVM-KV0),KR2=KB+KS*(KUM-KU0);
const bay=union([roofed(bayFoot,[[0,-KS,KR1+KS*KVM],[0,KS,KR1-KS*KVM]]),roofed(bayFoot,[[-KS,0,KR2+KS*KUM],[KS,0,KR2-KS*KUM]])]);
// Traptorentje links van de toren (BAG: kwartcirkel om u -1,3 v 1,75 met 1,55 m straal): achtkantig, muren tot 5,6 m,
// tentdak met witte graten naar de hoek tegen toren en voorgevel tot 7,6 m (foto's).
const SC=[-1.3,1.75],SR=1.55,SZ=5.6;
const pol=a=>[SC[0]+SR*Math.cos(a*Math.PI/180),SC[1]+SR*Math.sin(a*Math.PI/180)];
const stairFoot=[[-1.0,1.5],[-2.85,1.5],pol(180),pol(135),pol(90),[-1.0,SC[1]+SR]];
const stair=union([prism(stairFoot,B,SZ),hull([...ring([pol(180),pol(135),pol(90)],SZ-.01),[SC[0],SC[1],SZ+2.0],[SC[0]+.3,SC[1],SZ],[SC[0],SC[1]-.3,SZ]])]);

// Veelhoekige uitbouw achter het schip (AHN-DSM: 5 m breed, schilddak met de nok NAP +25,4 tegen de achtergevel, hoekkeper
// tot u 18,4; goot NAP +22,4; luchtfoto: driezijdige sluiting): halve achtkant, helling 1,2 (50°).
const AV=2.5,AU1=16.9,AE=AU1+AV*(2-Math.SQRT2),AZ=nap(22.4),AK=1.2;
const apseFoot=[[UR-.2,-AV],[AU1,-AV],[AE,-AV*(Math.SQRT2-1)],[AE,AV*(Math.SQRT2-1)],[AU1,AV],[UR-.2,AV]];
const apse=roofed(apseFoot,[0,1,2,3,4].map(i=>edgePlane(apseFoot[i],apseFoot[i+1],AK,AZ)));
// Platte aanbouwen (BAG-contour, 3D BAG/AHN-DSM): zaal achter het schip NAP +20,87, gang langs het buurpand als lessenaarsdak
// NAP +21,4..20,65, kopse aanbouw NAP +20,97 en de zaal aan de westzijde NAP +21,75.
const annex=union([prism(rect(UR-.2,-4.62,19.42,4.19),B,nap(20.87)),
  roofed(rect(19.3,.8,27.2,4.25),[[0,-.22,nap(21.4)+.22*.8]],8),
  prism(rect(27.1,.8,29.75,5.9),B,nap(20.97)),
  prism(rect(19.3,4.15,27.0,12.73),B,nap(21.75))]);

let solid=union([nave,coping,...gutters,...lisenes,tower,portal,bay,stair,apse,annex]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1, spitse top (≥ 50°) zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const diamond=(c,n,r,zc,depth=.3)=>{const t=[-n[1],n[0]],pts=[];for(const dd of [-.4,depth])for(const [s,z] of [[0,zc-r],[r,zc],[0,zc+r],[-r,zc]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[];
// Schip: zes hoge spitsboogvensters per zijde (foto's: 1,0 m breed, 1,8..6,8 m), gelijk verdeeld tussen de lisenen.
for(let k=0;k<6;k++){const u=.9+k*2.6;cuts.push(niche([u,VW],[0,1],1.0,1.8,6.8),niche([u,-VW],[0,-1],1.0,1.8,6.8))}
// Voorgevel: rond venster boven het traptorentje (foto's), als ruit van 1,2 m.
cuts.push(diamond([UF,3.0],[-1,0],.65,8.4));
// Toren voorzijde: deur in het portaal (spitsboog 1,5 m tot 4,0 m), twee geledingen gekoppelde vensters (één nis per paar,
// 1,3 m breed) en het galmgat; zijkanten: galmgat (foto's, schaal op de kroonlijsthoogte).
const W_=[-1,0];
cuts.push(niche([TU0-.2,PVM],W_,1.5,0,4.0,.45),niche([TU0,TC[1]],W_,1.3,7.8,10.2),niche([TU0,TC[1]],W_,1.3,10.9,13.2),niche([TU0,TC[1]],W_,.9,13.6,15.0));
cuts.push(niche([TC[0],TV1],[0,1],.9,13.6,15.0),niche([TC[0],TV0],[0,-1],.9,13.6,15.0));
// Portaaltje en traptorentje: kleine spitsboogvensters (foto's).
cuts.push(niche([KU0,KVM],W_,.9,1.6,3.4,.3),niche([KUM,KV0],[0,-1],.9,1.6,3.4,.3),niche([KUM,KV0],[0,-1],.9,3.9,5.2,.3));
{const a=135*Math.PI/180;cuts.push(niche(pol(135),[Math.cos(a),Math.sin(a)],.9,1.6,3.4,.3),niche(pol(135),[Math.cos(a),Math.sin(a)],.9,3.9,5.1,.3))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels rondom (voor portaal, portaaltje en traptorentje, langs beide zijgevels, achter de
// aanbouwen). AHN-DTM: voor 17,1..17,2, langs het schip 17,2..17,5, achter 17,6.
const gp=[[-5.0,.1],[-4.1,-2.6],[-3.0,3.4],[1.5,5.3],[7.5,5.2],[13,5.2],[1.5,-5.2],[7.5,-5.2],[13,-5.2],[17.5,-5.4],[23,13.5],[30.5,3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Evangelisch-Lutherse Kerk Apeldoorn',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0200100000301666'],description:'Neogotische zaalkerk uit 1896 met middentoren in de voorgevel: portaal met wimperg, gekoppelde spitsboogvensters, witte kroonlijst en geknikte achtkante spits, veelhoekig traptorentje en portaaltje met kruisende zadeldaken naast de toren, schip onder een zadeldak van 53° met zes spitsboogvensters per zijde, veelhoekige uitbouw met schilddak en platte aanbouwen achter; oorsprong op de nok bij de voorgevel, X-as langs de nok naar achteren (117,3° linksom van RD-oost).',realWorld:{groundNapM:NAP,naveRidgeNapM:31.2,naveEaveNapM:+(EZ+NAP).toFixed(2),roofPitchDeg:53.2,naveM:[16.7,8.9],towerPlanM:[3.7,3.4],towerCorniceNapM:33.0,spireTopNapM:39.0,apseRidgeNapM:25.4,annexRoofNapM:[20.87,21.75],built:1896},sources:['https://reliwiki.nl/index.php/Apeldoorn,_Professor_R%C3%B6ntgenstraat_9_-_Evangelisch-Lutherse_Kerk','https://www.openstreetmap.org/way/262999948','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0200100000301666','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
