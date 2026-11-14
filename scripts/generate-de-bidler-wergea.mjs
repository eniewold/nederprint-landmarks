import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// De Bidler, Wergea (Grote Buren): voormalige hervormde kerk, gebouwd 1872, in gebruik 1874 (BAG noemt 1820), sinds 1973
// theaterkerk. Neogotische zaalkerk met driezijdige oostsluiting onder één zadeldak met schild over de sluiting, lisenen
// tussen de vensters, hoekpijlers met pinakels aan de westgevel en een vierkante westtoren met ingangsportaal, een
// achtkante klokkenverdieping met vier hoekpinakels en een achtkante leien spits met vier wijzerfrontalen. Eén BAG-pand.
// Stelsel: u oost langs de nok (RD 2,59° vanaf oost, uit beide langsgevels in de BAG), v noord, u = 0 / v = 0 op RD
// 185598,288 / 573999,47 (midden van de westgevel van het schip); z boven maaiveld NAP +1,7 (AHN-DTM 1,57 noord .. 2,0 zuid).
const slug='de-bidler-wergea',B=-.3,NAP=1.7,O=[185598.288,573999.47],axis=[.998977,.045211];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;

// Schip (BAG): langsgevels op v ±5,95, westgevel op u 0, langsgevels tot u 23,93, schuine zijden van de sluiting naar
// (29,1, ±2,95), oostgevel op u 29,1. Dak: nok NAP +16,75 (AHN-DSM 16,6..16,7, vlakfit 16,8), helling 0,85 per m (40,4°,
// vlakfit op het AHN-DSM 0,835..0,878), goot op de muur NAP +11,7 (3D BAG 11,8..12,0 net binnen de goot). De sluiting krijgt
// drie schilden van dezelfde helling vanaf haar eigen gootlijnen (AHN-DSM op de as: 15,6 op u 25, 14,3 op u 26).
const S=.85,R=nap(16.75),W=5.948,UN=23.93,UE=29.1,VE=2.95,E=R-S*W;
const foot=[[0,-W],[UN,-W],[UE,-VE],[UE,VE],[UN,W],[0,W]];
const edgePlane=([pu,pv],[qu,qv])=>{const du=qu-pu,dv=qv-pv,l=Math.hypot(du,dv),mu=dv/l,mv=-du/l;return [-S*mu,-S*mv,E+S*(mu*pu+mv*pv)]};
const naveRoof=[edgePlane(foot[0],foot[1]),edgePlane(foot[1],foot[2]),edgePlane(foot[2],foot[3]),edgePlane(foot[3],foot[4]),edgePlane(foot[4],foot[5])];
const nave=roofed(foot,naveRoof);
// Bakgoot met overstek rondom, behalve aan de westgevel (topgevel): kraag van 47° tot 0,3 m buiten de muur.
const offsetPoly=(pts,dist)=>{const L=pts.length,lines=pts.map((p,i)=>{const q=pts[(i+1)%L],du=q[0]-p[0],dv=q[1]-p[1],l=Math.hypot(du,dv),m=[dv/l,-du/l],d=dist[i];return {p:[p[0]+m[0]*d,p[1]+m[1]*d],t:[du/l,dv/l]}});
  return pts.map((_,i)=>{const a=lines[(i-1+L)%L],b=lines[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0];const s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};
const ring=(d,z)=>offsetPoly(foot,[d,d,d,d,d,0]).map(([u,v])=>[u,v,z]);
const gutter=hull([...ring(0,E-.85),...ring(.3,E-.2),...ring(.3,E+.1)]);

// Hoekpijlers aan de westgevel (foto's RCE 1976 en 2008): 0,9 m in het vierkant over de hoek, tot net boven de goot, met
// een vierkante pinakel tot circa 3 m boven de goot (geschat).
const pier=(u,v)=>[prism(rect(u-.45,v-.45,u+.45,v+.45),B,E+.7),hull([[u-.45,v-.45,E+.6],[u+.45,v-.45,E+.6],[u+.45,v+.45,E+.6],[u-.45,v+.45,E+.6],[u,v,E+3.3]])];
// Lisenen tussen de vensters en op de hoeken van de sluiting (foto's): 0,7 m breed, 0,3 m voor de muur, bovenkant op 45°
// tegen de goot.
const lisene=([cu,cv],[nu,nv],w=.7,d=.3)=>{const tu=-nv,tv=nu,r=w/2,pts=[];for(const s of [-r,r]){for(const [dd,z] of [[-.2,B],[d,B],[d,E-.9],[-.2,E-.9+.2+d]])pts.push([cu+tu*s+nu*dd,cv+tv*s+nv*dd,z])}return hull(pts)};
const lisenes=[];
for(const u of [4.68,9.36,14.04,18.72])lisenes.push(lisene([u,W],[0,1]),lisene([u,-W],[0,-1]));
const bis=(a,b)=>{const l=Math.hypot(a[0]+b[0],a[1]+b[1]);return [(a[0]+b[0])/l,(a[1]+b[1])/l]};
const nD=(()=>{const du=UE-UN,dv=VE-W,l=Math.hypot(du,dv);return [-dv/l,du/l]})();// noordoostelijke schuine zijde
lisenes.push(lisene([UN,W],bis([0,1],nD),.8),lisene([UN,-W],bis([0,-1],[nD[0],-nD[1]]),.8),lisene([UE,VE],bis([1,0],nD),.8),lisene([UE,-VE],bis([1,0],[nD[0],-nD[1]]),.8));

// Toren (BAG u -3,19..0,84, v -2,0..2,0, vierkant 4,03 m): hoogtes uit de frontale RCE-foto van de westgevel (1976),
// geschaald op de torenbreedte en gecontroleerd met het AHN-DSM (schachthoeken 17,5..20, top 36,1 op 0,5 m):
// kroonlijst NAP +18,75, achtkante klokkenverdieping (3,5 m over de vlakken) tot NAP +23,7, vier hoekpinakels tot +22,0,
// wijzerfrontalen tot NAP +26,1 en een achtkante spits tot NAP +37,5.
const TC=[-1.175,0],TH=2.015,TF=1.75,ZC=nap(18.75),ZB=nap(23.7),ZG=nap(26.1),ZT=nap(37.5);
const sq=(r,z)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[TC[0]+a*r,TC[1]+b*r,z]);
const oct=(rf,z)=>{const rc=rf/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [TC[0]+rc*Math.cos(a),TC[1]+rc*Math.sin(a),z]})};
const shaft=prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),B,ZC);
const cornice=hull([...sq(TH,ZC-.55),...sq(TH+.25,ZC-.25),...sq(TH+.25,ZC)]);
const belfry=hull([...oct(TF,ZC-.1),...oct(TF,ZB)]);
const spireTop=hull([...oct(TF+.15,ZB-.15),...oct(TF+.15,ZB),[TC[0],TC[1],ZT]]);
const eaveKraag=hull([...oct(TF,ZB-.35),...oct(TF+.15,ZB-.15)]);
const pinn=[];for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const c=[TC[0]+a*1.53,TC[1]+b*1.53];
  pinn.push(prism(rect(c[0]-.45,c[1]-.45,c[0]+.45,c[1]+.45),ZC-.1,ZC+2.0),hull([[c[0]-.45,c[1]-.45,ZC+1.9],[c[0]+.45,c[1]-.45,ZC+1.9],[c[0]+.45,c[1]+.45,ZC+1.9],[c[0]-.45,c[1]+.45,ZC+1.9],[c[0],c[1],nap(22.0)]]))}
// Wijzerfrontalen op de vier hoofdzijden: zadeldakje haaks op de zijde, zo breed als het achtkantvlak (1,45 m).
const GW=TF*Math.tan(Math.PI/8),gables=[];
for(const [nu,nv] of [[1,0],[-1,0],[0,1],[0,-1]]){const tu=-nv,tv=nu,pts=[];
  for(const [dd,zb] of [[0,ZB-.6],[TF,ZB-.3],[TF+.15,ZB-.15]])for(const [s,z] of [[-GW,zb],[GW,zb],[GW,ZB],[0,ZG],[-GW,ZB]])pts.push([TC[0]+nu*dd+tu*s,TC[1]+nv*dd+tv*s,z]);gables.push(hull(pts))}
// Ingangsportaal voor de westzijde van de toren (foto's 1976 en 2008): 3,6 m breed, 0,7 m voor de toren, steile topgevel
// van NAP +5,0 naar +8,7.
const PU0=TC[0]-TH-.7,PU1=TC[0]-TH+.2,PE=nap(5.0),PA=nap(8.7),PK=(PA-PE)/1.8;
const portal=roofed(rect(PU0,-1.8,PU1,1.8),[[0,-PK,PA],[0,PK,PA]]);

let solid=union([nave,gutter,...pier(0,W),...pier(0,-W),...lisenes,shaft,cornice,belfry,eaveKraag,spireTop,...pinn,...gables,portal]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP, spitse top (≥ 50°).
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Rond venster (oculus) met een spitse bovenkant, zodat het zonder steun print.
const oculus=(c,n,d,zc,depth=.3)=>{const t=[-n[1],n[0]],r=d/2,pts=[];zc=nap(zc);
  for(const dd of [-.3,depth]){for(let k=0;k<=8;k++){const a=Math.PI+k*Math.PI/8;pts.push([c[0]+t[0]*r*Math.cos(a)-n[0]*dd,c[1]+t[1]*r*Math.cos(a)-n[1]*dd,zc+r*Math.sin(a)])}pts.push([c[0]-n[0]*dd,c[1]-n[1]*dd,zc+1.25*r])}return hull(pts)};
const cuts=[],N_=[0,1],S_=[0,-1],W_=[-1,0],E_=[1,0];
// Langsgevels: vijf spitsboogvensters per zijde, 2,0 m breed, NAP +3,7..+10,3 (foto's 2008, 2017, RCE 1976).
for(const u of [2.34,7.02,11.7,16.38,21.06])cuts.push(niche([u,W],N_,2.0,3.7,10.3),niche([u,-W],S_,2.0,3.7,10.3));
// Schuine zijden van de sluiting: één breder venster; oostgevel dicht met een deur (foto's 1976 en 2017).
const mid=[(UN+UE)/2,(W+VE)/2];
cuts.push(niche(mid,nD,2.4,3.7,10.3),niche([mid[0],-mid[1]],[nD[0],-nD[1]],2.4,3.7,10.3),niche([UE,0],E_,1.3,1.7,4.3));
// Zuidgevel: later ingebrachte deur onder het middelste venster (fy.wikipedia, foto 2017).
cuts.push(niche([11.7,-W],S_,1.6,1.7,4.2));
// Westgevel naast de toren: een spitsboogvenster aan elke kant (foto 1976).
for(const v of [-4.0,4.0])cuts.push(niche([0,v],W_,1.8,5.0,10.2));
// Toren: deur in het portaal, hoog venster boven het portaal, oculi op drie zijden, galmgaten in de klokkenverdieping.
cuts.push(niche([PU0,0],W_,1.7,1.7,6.4),niche([TC[0]-TH,0],W_,1.6,8.8,13.5));
cuts.push(oculus([TC[0]-TH,0],W_,1.45,15.7),oculus([TC[0],TH],N_,1.3,15.7),oculus([TC[0],-TH],S_,1.3,15.7));
for(const [nu,nv] of [[1,0],[-1,0],[0,1],[0,-1]])cuts.push(niche([TC[0]+nu*TF,TC[1]+nv*TF],[nu,nv],.9,19.4,22.9,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels rondom (toren, westgevel, beide langsgevels, sluiting).
const gp=[[-4.6,0],[-.8,4.2],[-.8,-4.2],[4,6.8],[12,6.8],[20,6.8],[4,-6.8],[12,-6.8],[20,-6.8],[27,5.2],[27,-5.2],[29.9,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'De Bidler Wergea',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0055100000254327'],description:'Voormalige hervormde kerk uit 1872, neogotische zaalkerk met driezijdige oostsluiting onder één zadeldak met schilden, lisenen, hoekpijlers met pinakels en een vierkante westtoren met portaal, achtkante klokkenverdieping met hoekpinakels en een achtkante spits met wijzerfrontalen; oorsprong midden op de westgevel van het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:+(E+NAP).toFixed(2),ridgeNapM:16.75,roofPitchDeg:40.4,towerCorniceNapM:18.75,belfryEaveNapM:23.7,clockGableNapM:26.1,spireTopNapM:37.5,naveWidthM:11.9,lengthM:32.3,towerWidthM:4.03,built:1872},sources:['https://nl.wikipedia.org/wiki/De_Bidler','https://fy.wikipedia.org/wiki/De_Bidler_(Wergea)','https://www.wikidata.org/wiki/Q12012906','https://commons.wikimedia.org/wiki/Category:De_Bidler','https://commons.wikimedia.org/wiki/File:Westgevel_toren_-_Warga_-_20249646_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zuid-oost_gevel,_exterieur_-_Warga_-_20249643_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Noord-oost_gevel_-_Warga_-_20249644_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Theaterkerk_De_Bidler_in_Warga.jpg','https://commons.wikimedia.org/wiki/File:Achterzijde_van_theaterkerk_De_Bidler.jpg','https://commons.wikimedia.org/wiki/File:De_Bidler_Wergea.jpg','https://www.openstreetmap.org/way/291954573','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0055100000254327','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
