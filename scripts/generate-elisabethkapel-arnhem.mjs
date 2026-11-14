import {union,hull,prism,rect,writeLandmark,scale,downFaces,Manifold,CrossSection,ccw} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Elisabethkapel Arnhem (Zwarteweg 25), rijksmonument 516739: kapel van het voormalige Sint Elisabeth's Gasthuis, een neogotische
// dubbelkerk van J.W. Boerbooms (onderkerk 1897) en W.G. Welsing (bovenkerk 1904-1905). Driebeukige hallenkerk van vijf travees
// met het koor op het westen: zadeldak over middenbeuk en koor met schilden boven de 5/8-sluiting, per travee van de zijbeuken
// een dwars schilddak tegen de hoofdkap, een achtkante dakruiter met open lantaarn en naaldspits op de overgang schip-koor,
// steunberen met versnijdingen en pinakels, aan weerszijden van het koor een kapel met drie sluitingszijden en een plat dak achter
// een balustrade, en neogotische dakkapellen met piramidedaken op de koorschilden. Het oosteinde sluit aan op de ziekenhuisvleugel.
// Stelsel: u langs de nok van west (koor) naar oost, 0,45° rechtsom van RD-oost (richting van beide langsgevels in de BAG);
// v 90° linksom (noord); u = 0 / v = 0 op RD 189247,0 / 444217,3 (nok in het AHN-DSM, midden tussen de langsgevels);
// z boven NAP +25,3 (AHN-DTM rondom 25,2..25,7, 3D BAG-maaiveld 25,28).
const slug='elisabethkapel-arnhem',B=-.3,NAP=25.3,O=[189247.0,444217.3],axis=[0.99997,-0.00785];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>+(z-NAP).toFixed(3);
// Dakvlak dat vanaf de lijn p→q (veelhoek linksom) met helling k naar binnen oploopt vanaf hoogte z0.
const edgePlane=([pu,pv],[qu,qv],k,z0)=>{const l=Math.hypot(qu-pu,qv-pv),mu=-(qv-pv)/l,mv=(qu-pu)/l;return [k*mu,k*mv,z0-k*(mu*pu+mv*pv)]};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
// Punt in een gevelstelsel: p op de gevel, n uitwendige normaal, t langs de gevel, d naar buiten.
const at=(p,n,t,d,z)=>[p[0]-n[1]*t+n[0]*d,p[1]+n[0]*t+n[1]*d,z];

// Middenbeuk en koor (BAG-contour; AHN-DSM): koor- en middenbeukmuren op v ±4,0, nok NAP +48,0 (DSM 47,8..48,0 over de hele
// lengte, 3D BAG 47,8..48,1), helling 1,675 (59°, 3D BAG 59,0/59,1°, DSM-fit 60..66° vlak onder de nok), dus goot NAP +41,3.
// Koorsluiting 5/8 met middelpunt u -12,33: westgevel op u -16,33 (BAG -16,29..-16,36), zijden van 3,31 m; schilden met dezelfde
// helling, top op NAP +48,0 boven het middelpunt (3D BAG 47,8 op u -12,6). Oostgevel tegen de ziekenhuisvleugel op u 16,75.
const VC=4.0,KR=1.675,RZ=nap(48.0),EZ=RZ-KR*VC,UC=-12.33,UW=UC-VC,SD=VC*Math.tan(Math.PI/8),UE=16.75;
const body=[[UE,-VC],[UE,VC],[UC-SD,VC],[UW,SD],[UW,-SD],[UC-SD,-VC]];
const main=roofed(body,[[0,-KR,RZ],[0,KR,RZ],edgePlane(body[2],body[3],KR,EZ),edgePlane(body[3],body[4],KR,EZ),edgePlane(body[4],body[5],KR,EZ)]);

// Zijbeuken: vijf travees tussen u -7,9 (westwand naast de koorkapellen) en 13,2; per travee een dwars schilddak (AHN-DSM:
// nokken NAP +45,1 op u -5,6 / -1,25 / 3,0 / 7,2 / 11,25; 3D BAG: zijvlakken 58..60°, schilden 55..57°), goot NAP +41,6 op de
// langsgevels v ±7,1. Kilgoten op de middens tussen de nokken.
const VA=7.1,UA0=-7.9,UA1=13.2,TZ=nap(45.1),TE=nap(41.6),TK=1.667,TH=(TZ-TE)/2.3;
const ridges=[-5.6,-1.25,3.0,7.2,11.25],bounds=[UA0,...ridges.slice(1).map((c,i)=>(c+ridges[i])/2),UA1];
const aisles=ridges.map((c,i)=>roofed(rect(bounds[i],-VA,bounds[i+1],VA),[[TK,0,TZ-TK*c],[-TK,0,TZ+TK*c],[0,-TH,TE+TH*VA],[0,TH,TE+TH*VA]]));
// Oosttravee tegen de ziekenhuisvleugel (u 13,2..16,75; zuidgevel op v -7,69): lessenaarsdaken van 23° van NAP +40,8 tegen de
// middenbeuk tot NAP +39,4 (3D BAG), de middenbeukkap loopt door tot de oostgevel.
const LZ=nap(40.8),LK=.42;
const eastBay=union([roofed(rect(UA1-.05,VC-.05,UE,VA),[[0,-LK,LZ+LK*VC]]),roofed(rect(UA1-.05,-7.69,UE,-VC+.05),[[0,LK,LZ+LK*VC]])]);

// Koorkapellen (BAG): drie sluitingszijden tussen de westwand van de zijbeuk en de koortravee, plat dak achter een balustrade
// (AHN-DSM en 3D BAG NAP +33,6). Balustrade als borstwering van 0,9 m dik en 0,7 m hoog; hoekpenanten met piramidevormige
// bekroning (foto's).
const chapelN=[[UA0,VC],[UA0,VA],[-10.6,8.3],[-13.5,7.25],[-13.8,5.4],[UC-SD,VC]];
const CZ=nap(33.6),chapelS=chapelN.map(([u,v])=>[u,-v]);
const chapel=(poly)=>{const cs=new CrossSection([ccw(poly)]);return prism(poly,B,CZ).subtract(Manifold.extrude(cs.offset(-.9,'Miter'),2).translate([0,0,CZ-.7]))};
const penant=(p,n)=>{const c=at(p,n,0,-.5,0);return union([prism(rect(c[0]-.45,c[1]-.45,c[0]+.45,c[1]+.45),CZ-1,CZ+.3),hull([[c[0]-.45,c[1]-.45,CZ+.29],[c[0]+.45,c[1]-.45,CZ+.29],[c[0]+.45,c[1]+.45,CZ+.29],[c[0]-.45,c[1]+.45,CZ+.29],[c[0],c[1],CZ+1.6]])])};
const cent=poly=>[poly.reduce((s,p)=>s+p[0],0)/poly.length,poly.reduce((s,p)=>s+p[1],0)/poly.length];
const chapels=[];
for(const poly of [chapelN,chapelS]){const c=cent(poly);chapels.push(chapel(poly));for(const k of [2,3,4]){const n=unit([poly[k][0]-c[0],poly[k][1]-c[1]]);chapels.push(penant(poly[k],n))}}

// Steunberen (BAG: 0,9 m voor de langsgevels, 0,9..1,0 m breed): versnijding met afzaat op de hoogte van de onderkerk en onder de
// vensters van de bovenkerk, pinakel op de tweede afzaat, ezelsrug onder de goot (register, foto's).
const pier=(p,n,w,top,{low=7.3,mid=11.6,deep=.9}={})=>{const piece=(pts)=>{const q=[];for(const t of [-w/2,w/2])for(const [d,z] of pts)q.push(at(p,n,t,d,z));return hull(q)};
  return union([piece([[-.4,B],[deep,B],[deep,low],[.6,low+.3],[-.4,low+.3]]),piece([[-.4,low+.2],[.6,low+.2],[.6,mid],[.4,mid+.2],[-.4,mid+.2]]),
    piece([[-.4,mid+.1],[.4,mid+.1],[.4,top-.4],[0,top],[-.4,top]]),
    hull([...[-w/2,w/2].flatMap(t=>[at(p,n,t,0,mid),at(p,n,t,.6,mid)]),at(p,n,0,.3,mid+1.8)])])};
const piers=[];
for(const u of [-7.45,-3.37,.87,5.1,9.3])for(const s of [1,-1])piers.push(pier([u,s*VA],[0,s],u<-7?.9:.95,TE-.6));
for(const s of [1,-1]){piers.push(pier([UW,s*SD],[Math.cos(Math.PI*7/8),s*Math.sin(Math.PI*7/8)],.9,EZ-.6),pier([UC-SD,s*VC],[Math.cos(Math.PI*5/8),s*Math.sin(Math.PI*5/8)],.9,EZ-.6))}
// Steunberen van de koorkapellen: tot onder de balustrade.
const chapelPier=(p,n)=>{const q=[];for(const t of [-.45,.45])for(const [d,z] of [[-.4,B],[.7,B],[.7,CZ-1.6],[0,CZ-.9],[-.4,CZ-.9]])q.push(at(p,n,t,d,z));return hull(q)};
for(const poly of [chapelN,chapelS]){const c=cent(poly);for(const k of [2,3])piers.push(chapelPier(poly[k],unit([poly[k][0]-c[0],poly[k][1]-c[1]])))}

// Uitkragende gootlijst: kraag van 45° tot 0,3 m buiten de gevel onder de goten van zijbeuken en koor.
const kraag=(a,b,n,z)=>{const pts=[];for(const p of [a,b]){pts.push([p[0],p[1],z-.9],[p[0]-n[0]*.3,p[1]-n[1]*.3,z-.6],[p[0]+n[0]*.3,p[1]+n[1]*.3,z-.3],[p[0]+n[0]*.3,p[1]+n[1]*.3,z-.05],[p[0]-n[0]*.3,p[1]-n[1]*.3,z-.05])}return hull(pts)};
const gutters=[kraag([UA0,VA],[UA1,VA],[0,1],TE),kraag([UA0,-VA],[UA1,-VA],[0,-1],TE)];
for(let k=2;k<5;k++){const p=body[k],q=body[k+1],n=unit([q[1]-p[1],-(q[0]-p[0])]);gutters.push(kraag(p,q,n,EZ))}
for(const s of [1,-1])gutters.push(kraag([UC-SD,s*VC],[UA0+.1,s*VC],[0,s],EZ));

// Dakruiter (AHN-DSM: lantaarn 2 m breed op u -7,75, hoogste cel NAP +58,1; foto's): achtkant met apothema 1,0 tot NAP +52,6, lijst
// op een kraag, naaldspits met acht vlakken tot NAP +61,0 (uit foto's geschat; kruis en windvaan weggelaten).
const DR=[-7.75,0],oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4,R=r/Math.cos(Math.PI/8);return [DR[0]+R*Math.cos(a),DR[1]+R*Math.sin(a),z]});
const LT=nap(52.6),ST=nap(61.0);
const turret=union([hull([...oct(1.0,RZ-2.5),...oct(1.0,LT-.25)]),hull([...oct(1.0,LT-.26),...oct(1.2,LT-.05)]),hull([...oct(1.2,LT-.06),...oct(1.2,LT+.15)]),hull([...oct(1.15,LT+.14),[DR[0],DR[1],ST]])]);

// Dakkapellen met piramidedak op de schuine koorschilden (foto's, register): 1,2 m breed, voorkant 1,6 m binnen de goot.
const dormers=[];
for(const s of [1,-1]){const p=[(body[2][0]+body[3][0])/2,s*(body[2][1]+body[3][1])/2],n=unit([-1,s]),fz=EZ+KR*1.6;
  const box=[];for(const t of [-.6,.6])for(const d of [-1.6,-3.6])for(const z of [fz-1.2,fz+1.3])box.push(at(p,n,t,d,z));
  dormers.push(hull(box),hull([...[-.6,.6].flatMap(t=>[-1.6,-3.6].map(d=>at(p,n,t,d,fz+1.29))),at(p,n,0,-2.4,fz+2.8)]))}

let solid=union([main,...aisles,eastBay,...chapels,...piers,...gutters,turret,...dormers]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1, spitse top (≥ 50°) zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[];
// Zijbeuken: per travee een driedelig spitsboogvenster in de bovenkerk (2,0 m breed, 7,4..14,4 m) en een breed venster in de
// onderkerk (1,8 m, 1,0..3,6 m), midden tussen de steunberen (foto's).
for(const u of [-5.41,-1.25,2.99,7.2,11.25])for(const s of [1,-1])cuts.push(niche([u,s*VA],[0,s],2.0,7.4,14.4),niche([u,s*VA],[0,s],1.8,1.0,3.6));
// Koor: tweedelige vensters (1,5 m, 9,2..15,0 m) in de drie sluitingszijden en boven de kapellen in de koortravee; onderkerk:
// getoogde deur met gekoppelde nissen erboven in de westzijde, vensters in de schuine zijden.
const W_=[-1,0];
cuts.push(niche([UW,0],W_,1.5,9.2,15.0),niche([UW,0],W_,1.4,0,2.8,.45),niche([UW,0],W_,1.6,3.8,6.0,.3));
for(const s of [1,-1]){const p=[(body[2][0]+body[3][0])/2,s*(body[2][1]+body[3][1])/2],n=unit([-1,s]);
  cuts.push(niche(p,n,1.5,9.2,15.0),niche(p,n,1.4,1.0,3.6),niche([-11.0,s*VC],[0,s],1.5,9.4,15.0),niche([UA0,s*5.55],W_,1.6,9.6,15.0));
  // Koorkapellen: korfboogvenster in de onderbouw en venster in de bovenbouw op de middelste sluitingszijde.
  const poly=s>0?chapelN:chapelS,a=poly[2],b=poly[3],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],c=cent(poly),nn=unit([m[0]-c[0],m[1]-c[1]]);
  cuts.push(niche(m,nn,1.4,1.0,3.4,.3),niche(m,nn,1.2,4.4,6.6,.3))}
// Dakruiter: galmgaten in de lantaarn op de vier hoofdrichtingen.
for(const a of [0,90,180,270]){const r=a*Math.PI/180,n=[Math.cos(r),Math.sin(r)];cuts.push(niche([DR[0]+n[0],DR[1]+n[1]],n,.7,LT-3.0,LT-.6,.3))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,7..1 m buiten de gevels (langs beide zijbeuken, voor de koorkapellen en de westzijde, zuidelijk van de
// oosttravee); het oosteinde sluit aan op de ziekenhuisvleugel. AHN-DTM rondom 25,2..25,4.
const gp=[[-18.0,0],[-16.5,4.6],[-16.5,-4.6],[-10.6,9.5],[-10.6,-9.5],[-1.25,8.6],[7.2,8.6],[13.5,8.0],[-1.25,-8.6],[7.2,-8.6],[15.0,-8.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Elisabethkapel Arnhem',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0202100000269124'],description:'Neogotische kapel van het Sint Elisabeth\'s Gasthuis (onderkerk 1897, bovenkerk 1904-1905): driebeukige hallenkerk van vijf travees met zadeldak over middenbeuk en koor, schilden boven de 5/8-sluiting op het westen, dwarse schilddaken per travee, steunberen met versnijdingen en pinakels, koorkapellen met plat dak achter een balustrade, dakkapellen op de koorschilden en een achtkante dakruiter met naaldspits; oorsprong op de nok midden tussen de langsgevels, X-as langs de nok naar het oosten (0,45° rechtsom van RD-oost).',realWorld:{groundNapM:NAP,ridgeNapM:48.0,mainEaveNapM:+(EZ+NAP).toFixed(2),roofPitchDeg:59.2,aisleRidgeNapM:45.1,aisleEaveNapM:41.6,chapelRoofNapM:33.6,turretLanternNapM:52.6,spireTopNapM:61.0,planM:[33.1,14.2],bays:5,built:[1897,1905]},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/516739','https://www.wikidata.org/wiki/Q17592799','https://commons.wikimedia.org/wiki/Category:Kapel_van_het_Sint_Elisabethgasthuis','https://www.openstreetmap.org/way/266930809','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0202100000269124','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
