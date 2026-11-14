import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Dorpskerk (hervormde kerk) aan het Marktplein 7 in Vaassen (gemeente Epe). Neogotische zaalkerk uit 1853 (architect B. Looman,
// gemeentelijk monument) met de voorgevel naar het oosten: een topgevel met een verhoogde gevelrand, hoekpijlers met open
// lantaarntjes, een vooruitspringend ingangsportaal met eigen topgevel en een roosvenster; de zijgevels hebben lisenen, vier
// spitsboogvensters en een zware gootlijst. Tegen de westgevel de laatgotische toren van ca. 1500 (rijksmonument 15362) met een
// achtkante leien spits en wijzerplaatkapellen; aan weerszijden van de toren een lage aanbouw (consistorie 1934 aan de zuidkant).
// Alles is één BAG-pand (0232100000016465).
// Gebouwstelsel: u langs de as van het schip (3,2 graden in RD: nok in het AHN en de 3D BAG 3,2-3,45, zuidgevel 3,35), v 90 graden
// linksom; (0, 0) ligt op RD 194617,50 / 477985,80, de oostgevel van de toren. De oorsprong ligt op de nok bij u = 10,8 (het midden
// van het model). Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op +14,1 tot +14,25; de modelnul ligt op +14,15.
const slug='de-vaassense-dorpskerk',G0=14.15,B=G0-.3,UO=10.8,VC=.05;
const C0=[194617.50,477985.80],A=3.2*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VC*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VC*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const pyramid=(u0,v0,u1,v1,z0,z1)=>hull([...at(rect(u0,v0,u1,v1),z0),[(u0+u1)/2,(v0+v1)/2,z1]]);

// Schip (BAG): westgevel op u = -0,84, oostgevel op u = 28,09, zuidgevel op v = -8,70, noordgevel op v = 8,80 (lisenen tot 9,05).
// Zadeldak met helling 0,824 (39,5 graden; AHN-vlakken 39,4 en 39,6, 3D BAG 39,3-39,8) tot de nok op NAP +28,90 (AHN 28,8-28,95,
// 3D BAG 28,93-28,97) boven het midden; de goten liggen daarmee op +21,69 (3D BAG 21,5-21,8).
const UW=-.84,UE=28.09,VS=-8.70,VN=8.80,R=28.90,K=.824,E=R-K*(VN-VC);
const roof=(dz=0)=>[[0,K,R+dz-K*VC],[0,-K,R+dz+K*VC]];
const nave=trim(prism(rect(UW,VS,UE,VN),B,40),roof());
// Lisenen (BAG noordgevel: 1,0 m breed en 0,25 m diep op u = 6,45-7,45, 13,35-14,35 en 20,25-21,25, een brede hoeklisene aan de
// westkant); de zuidgevel heeft ze op de foto's ook en krijgt ze gespiegeld. Ze lopen tot onder de gootlijst.
const pil=[];for(const [u0,u1] of [[UW,.56],[6.45,7.45],[13.35,14.35],[20.25,21.25]])pil.push(prism(rect(u0,VN-.1,u1,VN+.25),B,E-.6),prism(rect(u0,VS-.25,u1,VS+.1),B,E-.6));
// Gootlijst langs beide zijgevels: 0,45 m overstek met een onderkant van 45 graden en de bovenkant in het verlengde van het dakvlak.
const eave=(u0,u1,v,s)=>{const w=(d)=>[[u0,v+s*d],[u1,v+s*d]];
  return trim(hull([...at(w(-.6),E-1.7),...at(w(0),E-1.1),...at(w(.45),E-.65),...at(w(.45),E+3),...at(w(-.6),E+3)]),roof())};
const eaves=[eave(UW,UE,VS,-1),eave(UW,UE,VN,1)];
// Topgevels oost en west: gevelrand van 0,7 m die 0,5 m boven het dakvlak uitsteekt (foto's: verhoogde rand met een boogfries).
const parapets=[trim(prism(rect(UE-.7,VS,UE,VN),B,40),roof(.5)),trim(prism(rect(UW,VS,UW+.7,VN),B,40),roof(.5))];
// Hoekpijlers van de oostgevel (foto's van het oosten en zuidoosten): 1,5 m in het vierkant, 0,25 m voor beide gevels, tot +22,5
// boven de gootlijst, daarop een lantaarntje van 1,2 m tot +24,2 met blinde boognissen en een pyramidedak tot +25,6.
const eastPier=(v0,v1)=>{const vc=(v0+v1)/2,uc=UE-.5;return union([prism(rect(UE-1.25,v0,UE+.25,v1),B,22.5),prism(rect(uc-.6,vc-.6,uc+.6,vc+.6),22.49,24.2),
  pyramid(uc-.6,vc-.6,uc+.6,vc+.6,24.19,25.6)])};
const piers=[eastPier(VS-.25,VS+1.25),eastPier(VN-1.25,VN+.25)];
// Hoekpijlers van de westgevel (foto van het zuidwesten): 1,4 bij 1,25 m tot +22,7 met een pyramidedak tot +24,0.
const westPier=(v0,v1)=>union([prism(rect(UW,v0,.56,v1),B,22.7),pyramid(UW,v0,.56,v1,22.69,24.0)]);
piers.push(westPier(VS-.25,VS+1.0),westPier(VN-1.0,VN+.25));
// Pinakel op de top van de oostgevel: 1,0 m in het vierkant tot +30,0, pyramidedak tot +31,2.
const apex=union([prism(rect(UE-.95,VC-.5,UE,VC+.5),27,30),pyramid(UE-.95,VC-.5,UE,VC+.5,29.99,31.2)]);
// Ingangsportaal midden in de oostgevel: 3,6 m breed, 0,5 m voor de gevel, zadeldakje van 48 graden met de top op +21,4, geflankeerd
// door pijlertjes van 0,9 m met pyramidedakjes tot +21,3 (foto's van het oosten).
const PW=1.8,portal=union([trim(prism(rect(UE-.1,VC-PW,UE+.5,VC+PW),B,30),[[0,1.11,21.4-1.11*VC],[0,-1.11,21.4+1.11*VC]]),
  ...[-1,1].map(s=>{const v0=VC+s*(PW+.45)-.45;return union([prism(rect(UE-.1,v0,UE+.8,v0+.9),B,20.0),pyramid(UE-.1,v0,UE+.8,v0+.9,19.99,21.3)])})]);

// Toren (BAG u = -6,76 tot de westgevel van het schip, v = -3,48 tot 3,29; AHN-plateau tot u = 0): 6,77 m in het vierkant, een
// versnijding van 0,15 m op +24,8 (foto's), een gootlijst met 45 graden onderkant tot +34,2 (AHN-plateau 33,9-34,3, 3D BAG 34,2).
const TU0=-6.76,TU1=0,TV0=-3.48,TV1=3.29,TU=(TU0+TU1)/2,TV=(TV0+TV1)/2,IN=.15,ZB=24.8,ZC=34.2;
const tLow=rect(TU0,TV0,TU1,TV1),tUp=rect(TU0+IN,TV0+IN,TU1-IN,TV1-IN),tTop=rect(TU0-.25,TV0-.25,TU1+.25,TV1+.25);
const tower=union([prism(tLow,B,ZB-IN),hull([...at(tLow,ZB-IN-.01),...at(tUp,ZB)]),prism(tUp,ZB-.01,ZC-.75),
  hull([...at(tUp,ZC-.76),...at(tTop,ZC-.36),...at(tTop,ZC)])]);
// Achtkante leien spits (luchtfoto: acht vlakken, de hoeken van het torenvierkant vrij): over de vlakken 6,8 m op +34,2, een
// knik (uitzwaai) tot 5,6 m op +35,6 en de top op +53,2 (AHN-hoogste punt 53,4; kruis en haan weggelaten).
const oct=(rf,z)=>Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8,f=rf/Math.cos(Math.PI/8);return [TU+f*Math.cos(a),TV+f*Math.sin(a),z]});
const spire=union([hull([...oct(3.4,ZC-.01),...oct(2.8,35.6)]),hull([...oct(2.8,35.59),[TU,TV,53.2]])]);
// Wijzerplaatkapellen op de vier hoofdvlakken van de spits (AHN 36,8-37,8 op de noord-, oost- en zuidkant; foto's): 1,6 m breed,
// voorkant 0,35 m binnen de torengevel tot +36,6 met een zadeldakje van 51 graden tot +37,6.
const dormers=[0,1,2,3].map(k=>{const c=Math.cos(k*Math.PI/2),s=Math.sin(k*Math.PI/2),pts=[];
  for(const [t,z] of [[-.8,ZC-.01],[.8,ZC-.01],[.8,36.6],[0,37.6],[-.8,36.6]])for(const r of [1.2,3.03])pts.push([TU+r*c-t*s,TV+r*s+t*c,z]);return hull(pts)});

// Zuidelijke aanbouw (consistorie 1934; BAG u = -6,42 tot het schip, v = -8,75 tot de toren): dak met een westvlak van 36 graden
// (helling 0,73) en een zuidvlak van 40 graden (0,84) met goten op +18,4 (AHN-vlakken, 3D BAG 36,1 en 39,8 graden, goot 18,3-18,5);
// het loopt op tot +22,5 tegen toren en schip.
const sw=trim(prism(rect(-6.42,-8.75,UW+.3,TV0+.2),B,40),[[.73,0,18.4+.73*6.42],[0,.84,18.45+.84*8.75]]);
// Noordelijke aanbouw (BAG u = -4,85 tot het schip, v = 3,29 tot 5,54): lessenaarsdak van 46 graden naar het noorden met de goot op
// +17,8 (AHN 18,35-19,4 op v = 5,0-4,0; 3D BAG 45,8 graden en goot 17,81) en een schild van 45 graden aan de westkant.
const nw=trim(prism(rect(-4.85,TV1-.2,UW+.3,5.54),B,40),[[0,-1.05,17.8+1.05*5.54],[1,0,17.8+4.85]]);

// Vensters, deuren, galmgaten en nissen als blinde nissen; het profiel (s, z in NAP) wordt aan de achterkant evenveel verlaagd als de
// nis diep is, zodat het plafond onder 45 graden de muur in loopt. Maten uit de foto's, geschaald op goot, gevelbreedte en maaiveld.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],...Array.from({length:7},(_,k)=>[r*Math.cos(k*Math.PI/6),z1-r+r*Math.sin(k*Math.PI/6)]),[-r,z0]]};
const square=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const disc=(r,zc)=>Array.from({length:8},(_,k)=>[r*Math.cos(k*Math.PI/4+Math.PI/8),zc+r*Math.sin(k*Math.PI/4+Math.PI/8)]);
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const S=[0,-1],N=[0,1],W=[-1,0],Eo=[1,0],cuts=[];
// Zijgevels: vier spitsboogvensters van 2,1 m (+15,8 tot +20,5) per gevel, midden tussen de lisenen.
for(const u of [3.5,10.4,17.3,24.05])cuts.push(niche([u,VS],S,pointed(2.1,15.8,20.5)),niche([u,VN],N,pointed(2.1,15.8,20.5)));
// Oostgevel: twee spitsboogvensters van 2,0 m (+15,7 tot +20,9) naast het portaal, het roosvenster van 1,9 m op +23,2, de deur in het
// portaal (1,8 m, tot +18,6) en een blinde nis in de topgevel van het portaal.
for(const v of [VC-4.85,VC+4.85])cuts.push(niche([UE,v],Eo,pointed(2.0,15.7,20.9)));
for(const v of [VS+.5,VN-.5]){const s2=v<0?S:N;cuts.push(niche([UE-.5+.6,v],Eo,pointed(.5,22.7,23.9),.3),niche([UE-.5,v+s2[1]*.6],s2,pointed(.5,22.7,23.9),.3))}
cuts.push(niche([UE,VC],Eo,disc(.95,23.2)),niche([UE+.5,VC],Eo,pointed(1.8,B+.3,18.6),.4),niche([UE+.5,VC],Eo,disc(.45,19.7),.3));
// Toren: spitsboogdeur in de westgevel (1,6 m, tot +17,9), een venster op +21,0, kleine vensters op +27,0 en spitsboogvormige
// galmgaten van 1,1 m (+30,0 tot +32,4) in alle vier gevels (foto's van het westen, zuidwesten en noorden).
cuts.push(niche([TU0,TV],W,pointed(1.6,B+.3,17.9),.4),niche([TU0,TV],W,square(.9,20.4,21.8)));
for(const [p,n] of [[[TU0+IN,TV],W],[[TU,TV0+IN],S],[[TU,TV1-IN],N],[[TU1-IN,TV],Eo]]){cuts.push(niche(p,n,pointed(1.1,30.0,32.4)));if(n!==Eo)cuts.push(niche(p,n,square(.9,26.4,27.6)))}
// Wijzerplaten in de kapellen.
for(const k of [0,1,2,3]){const c=Math.cos(k*Math.PI/2),s=Math.sin(k*Math.PI/2);cuts.push(niche([TU+3.03*c,TV+3.03*s],[c,s],disc(.55,35.6),.3))}
// Aanbouwen: rondboogvensters van 1,0 m in de zuid- en westgevel van de consistorie, een deur en een venster aan de noordkant.
cuts.push(niche([-4.9,-8.75],S,round(1.0,15.0,17.5)),niche([-2.4,-8.75],S,round(1.0,15.0,17.5)),niche([-6.42,-6.1],W,round(1.0,15.0,17.5)));
cuts.push(niche([-4.85,4.4],W,square(1.0,B+.3,16.4)),niche([-2.6,5.54],N,round(1.0,15.2,17.0)));

const solid=union([nave,...pil,...eaves,...parapets,...piers,apex,portal,tower,spire,...dormers,sw,nw]).subtract(union(cuts)).translate([-UO,-VC,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-1,0 m buiten de gevels (gebouwstelsel, omgerekend naar het model): drie langs elke zijgevel, twee voor de
// oostgevel, twee voor de westgevel van de toren, één voor de westgevel van de consistorie en één voor de noordelijke aanbouw.
const gp=[[3.5,VS-1],[17.3,VS-1],[24.05,VS-1],[3.5,VN+1],[17.3,VN+1],[24.05,VN+1],[UE+1.3,VC-4.85],[UE+1.3,VC+4.85],[TU0-.9,TV-1.8],[TU0-.9,TV+1.8],[-7.3,-6.1],[-2.6,6.4]]
  .map(([u,v])=>[+(u-UO).toFixed(2),+(v-VC).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Dorpskerk Vaassen',origin:O,xAxis:axis,groundOffsetMetres:-.5,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0232100000016465'],
  description:'Dorpskerk (hervormde kerk) aan het Marktplein in Vaassen: neogotische zaalkerk uit 1853 onder één zadeldak met lisenen, gootlijsten en spitsboogvensters, een oostelijke topgevel met verhoogde gevelrand, hoekpijlers met lantaarntjes, toppinakel, ingangsportaal en roosvenster, tegen de westgevel de laatgotische toren van ca. 1500 met versnijding, gootlijst, achtkante spits met vier wijzerplaatkapellen, en aan weerszijden een lage aanbouw; vensters, deuren en galmgaten als blinde nissen; oorsprong op de nok 10,8 m oostelijk van de toren, x-as langs de as van het schip (3,2 graden), +y naar het noorden.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:R,eavesNapM:+E.toFixed(2),roofSlopeDeg:39.5,naveM:[+(UE-UW).toFixed(2),+(VN-VS).toFixed(2)],towerM:[+(TU1-TU0).toFixed(2),+(TV1-TV0).toFixed(2)],towerCorniceNapM:ZC,spireTopNapM:53.2,eastPinnaclesNapM:25.6,built:'toren ca. 1500 (1492), schip 1853, consistorie 1934'},
  sources:['https://nl.wikipedia.org/wiki/Dorpskerk_(Vaassen)','https://reliwiki.nl/index.php/Vaassen,_Marktplein_7_-_Dorpskerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/15362','https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Vaassen)','https://www.openstreetmap.org/way/284703033','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0232100000016465','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
