// Sint-Margaritakerk, Margraten (Eijsden-Margraten).
// Middeleeuwse mergeltoren (14e eeuw, omklamping en ingesnoerde spits 1617) en laatgotisch koor (15e eeuw)
// van de oude kerk; daar dwars op het eenbeukige schip van Alphons Boosten (1922-1928) met een steil
// zadeldak met opgewipte voet, een rond koor met lage kooromgang onder een tweeledig kegeldak, een lage
// ingangsbouw met eigen zadeldak en een paviljoen met tentdak aan de voet van de toren. Het oude koor
// staat als kapel tegen de noordoostzijde, de toren en de pastorie (zelfde BAG-pand) aan de zuidwestzijde.
// Bouwstelsel (u, v): u langs de as van het nieuwe schip naar de ingang (zuidoost, 57,5 graden rechtsom
// van RD-oost, gemeten aan de BAG-gevels en de nok), v naar het noordoosten (oude koor); oorsprong midden
// in het schip, z = 0 op NAP +172,0 m (AHN-maaiveld bij de oorsprong 172,2 m; het terrein loopt van
// 172,6 m bij het koor af naar 171,7 m voor de ingang).
// Maten uit BAG (contour), AHN dsm_05m/dtm_05m (nokken, goten, dakknikken, toren en spits) en foto's
// (vensters, portaal, steunberen, plint).
import {union,hull,prism,rect,dome,writeLandmark,scale,Manifold} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sint-margaritakerk-margraten',B=-.55;
const TH=-57.5*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[185577.32,314576.48];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// dakvlak dat bij afstand d buiten (cu,cv) langs normaal (nu,nv) op hoogte e ligt en met helling s naar binnen stijgt
const face=(nu,nv,pu,pv,e,s)=>[-s*nu,-s*nv,e+s*(pu*nu+pv*nv)];
// blinde nis met spitse top in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.1*r],[-r,z1-1.1*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// achthoek met platte zijden langs u en v, apothema a
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,k)=>{const ang=(22.5+45*k)*Math.PI/180,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(ang),cv+r*Math.sin(ang),z]});
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];
// profiel (d, z) loodrecht op een gevel, breedte w langs de gevel: voor steunberen en plinten
const profile=([cu,cv],[nu,nv],w,pts)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const t=[-nv,nu],p=[];for(const a of [-w/2,w/2])for(const [d,z] of pts)p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};

// Schip (Boosten): muren v ±7,65 van de kooraanzet (u -17,05) tot de voorgevel (u 19,9). Nok 17,25 m,
// dakvlak 1,66 (59 graden) tot v ±5,3, daaronder een opgewipte voet met helling 0,9 tot de goot op 6,35 m.
const NW=7.65,RIDGE=17.25;
const navePoly=rect(-17.05,-NW,19.9,NW);
const nave=union([roofed(navePoly,[[0,-1.66,RIDGE],[0,1.66,RIDGE]]),roofed(navePoly,[[0,-.9,13.23],[0,.9,13.23]])]);
// Rond koor met lage kooromgang (middelpunt u -17,05): muur r 7,65 tot 4,6 m met plint van kunradersteen,
// omgangsdak 1,2 en dan 1,7 tot r 3,75 op 10,4 m, korte trommel tot 11,4 m en een kegel (1,6) tot de nok.
const AC=-17.05;
const apseFull=dome([AC,0],[[7.95,B],[7.95,2.6],[7.65,2.9],[7.65,4.6],[6.0,6.55],[3.75,10.4],[3.7,10.4],[3.7,11.4],[.05,RIDGE-.08]],48);
const apse=apseFull.intersect(prism(rect(AC-12,-12,AC+.05,12),B-1,30));
// Ingangsbouw: u 19,8..24,66, v -6,58..6,35, nok 12,0 m, dakvlak 1,42 tot 3,5 m uit de as, voet 0,85 tot de goot (4,5 m).
const NC=-.115;
const narPoly=rect(19.8,-6.58,24.66,6.35);
const narthex=union([roofed(narPoly,[[0,-1.42,12.0+1.42*NC],[0,1.42,12.0-1.42*NC]]),roofed(narPoly,[[0,-.85,10.005+.85*NC],[0,.85,10.005-.85*NC]])]);
// hoekpijler links van de ingang (BAG) en vooruitspringend portaal met wimperg
const pier=hull([[24.6,-6.58,B],[25.74,-6.58,B],[25.74,-4.45,B],[24.6,-4.45,B],[24.6,-6.58,2.4],[25.74,-6.58,2.4],[25.74,-4.45,2.4],[24.6,-4.45,2.4],[24.6,-6.58,3.4],[24.6,-4.45,3.4]]);
const portal=union([prism(rect(24.6,NC-1.85,25.3,NC+1.85),B,4.0),hull([[24.6,NC-1.85,3.95],[25.3,NC-1.85,3.95],[24.6,NC+1.85,3.95],[25.3,NC+1.85,3.95],[24.6,NC,5.4],[25.3,NC,5.4]])]);
// schoorsteenachtige top op de voorgevel van het schip
const gableTop=prism(rect(19.4,-.45,20.3,.45),15.5,18.6);

// Paviljoen aan de voet van de toren: vierkant u -3,9..4,6, v -11,15..-2,65 (half in het schip), tentdak
// met top 11,0 m, helling 1,55 en opgewipte voet 0,9 tot de goot op 5,2 m.
const PC=[.35,-6.9],PH=4.25;
const pavPoly=rect(PC[0]-PH,PC[1]-PH,PC[0]+PH,PC[1]+PH);
const pyr=(top,s)=>[[1,0],[-1,0],[0,1],[0,-1]].map(([nu,nv])=>[-s*nu,-s*nv,top+s*(PC[0]*nu+PC[1]*nv)]);
const pavilion=union([roofed(pavPoly,pyr(11.0,1.55)),roofed(pavPoly,pyr(9.05,.9))]);

// Oud koor (15e eeuw): u -12,5..-3,45 (as u -7,975), driezijdige sluiting tot v 17,25; goot 8,34 m,
// dakvlakken 1,42 (55 graden), nok 14,77 m loodrecht op het schip, schild op de sluiting.
const OCu=-7.975,OCh=4.525,OE=8.34,OS=1.42;
const ocPoly=[[OCu-OCh,1.0],[OCu+OCh,1.0],[OCu+OCh,14.2],[OCu+2.275,17.25],[OCu-2.275,17.25],[OCu-OCh,14.2]];
const ocPlanes=[];
for(let i=1;i<ocPoly.length;i++){const [a,b]=[ocPoly[i],ocPoly[(i+1)%ocPoly.length]];const du=b[0]-a[0],dv=b[1]-a[1],l=Math.hypot(du,dv);ocPlanes.push(face(dv/l,-du/l,a[0],a[1],OE,OS))}
const oldChoir=roofed(ocPoly,ocPlanes);
// steunberen op de hoeken en langs de zijmuren, met verjongd profiel tot onder de goot
const bpro=[[-.3,B],[1.35,B],[1.35,2.6],[.5,6.6],[-.3,7.7]];
const dn=(a,b)=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const ocButtresses=[
  [[OCu+OCh,10.6],[1,0]],[[OCu-OCh,10.4],[-1,0]],
  [[OCu+OCh,14.2],dn(.95,.31)],[[OCu-OCh,14.2],dn(-.95,.31)],
  [[OCu+2.275,17.25],dn(.45,.89)],[[OCu-2.275,17.25],dn(-.45,.89)],
].map(([c,n])=>profile(c,n,.85,bpro));

// Toren (14e eeuw, mergel): 7,1 x 7,1 m (hart u -8,1, v -10,25) tot de goot op 15,2 m; laag tentdak
// (45 graden) naar een achtkante, ingesnoerde spits: apothema 1,8 m op 16,9 m, 1,0 m op 21,0 m, top 28,4 m.
const TC=[-8.1,-10.25],TW=3.55,TE=15.2;
const tower=union([
  prism(rect(TC[0]-TW,TC[1]-TW,TC[0]+TW,TC[1]+TW),B,TE),
  hull([...sq(TC[0],TC[1],TW,TE-.05),...oct(TC[0],TC[1],1.8,16.9)]),
  hull([...oct(TC[0],TC[1],1.8,16.85),...oct(TC[0],TC[1],1.0,21.0)]),
  hull([...oct(TC[0],TC[1],1.0,20.95),[TC[0],TC[1],28.4]]),
]);

// Pastorie (zelfde BAG-pand): u -17,2..-7,8; hoofdhuis v -25,3..-13,0 met nok 12,45 m langs v,
// dakvlakken 0,88 en goot 8,3 m, schoorsteen op de zuidwestelijke topgevel; daarachter een lager deel tot
// v -29,4 met nok 9,1 m en dakvlakken 0,66 (goot 6,0 m); laag plat verbindingsdeel (3,3 m) naar kerk en toren.
const PU=-12.5,gabled=(v0,v1,ridge,s)=>roofed(rect(-17.2,v0,-7.8,v1),[[s,0,ridge-s*PU],[-s,0,ridge+s*PU]]);
const pastorie=union([gabled(-25.3,-13.0,12.45,.88),gabled(-29.4,-25.2,9.1,.66)]);
const chimney=prism(rect(PU-.45,-25.3,PU+.45,-24.4),10,13.4);
const annex=union([prism(rect(-21.0,-14.4,-17.0,-7.2),B,3.3),prism(rect(-17.2,-13.1,-11.5,-7.4),B,3.3)]);

// Plint van kunradersteen langs de zijmuren van het schip (0,25 m vooruit, schuine kraag) en lisenen
// tussen de traveeën.
const plinth=(u0,u1,s)=>{const p=[];for(const u of [u0,u1])for(const [d,z] of [[-.2,B],[.25,B],[.25,2.75],[-.2,3.2]])p.push([u,s*(NW+d),z]);return hull(p)};
const plinths=[plinth(-17.05,-12.5,1),plinth(-3.45,19.9,1),plinth(4.6,19.9,-1)];
const pil=[[4.0,1],[12.0,1],[19.9,1],[12.0,-1],[19.9,-1]].map(([u,s])=>profile([u,s*NW],[0,s],1.0,[[-.3,B],[.5,B],[.5,5.7],[-.3,6.5]]));

let solid=union([nave,apse,narthex,pier,portal,gableTop,pavilion,oldChoir,...ocButtresses,tower,pastorie,chimney,annex,...plinths,...pil]);

const cuts=[];
// schip: grote rondboogvensters boven de plint, twee per zijde plus een kleiner bij het oude koor
for(const s of [1,-1])for(const u of [8.0,16.0])cuts.push(niche([u,s*NW],[0,s],3.6,3.2,6.05));
cuts.push(niche([0,NW],[0,1],2.4,3.3,5.7));
// voorgevel van het schip boven de ingangsbouw: rij galmgaten onder de top
cuts.push(niche([19.9,0],[1,0],2.2,13.3,14.7,.3));
// ingangsbouw: deur in het portaal, drie vensters in de topgevel
cuts.push(niche([25.3,NC],[1,0],2.0,-.25,3.4,.6));
for(const dv of [-1.2,0,1.2])cuts.push(niche([24.66,NC+dv],[1,0],.8,6.9,8.5,.3));
// kooromgang: rij kleine rondboogvensters boven de plint
for(let k=0;k<10;k++){const a=(100+16*k)*Math.PI/180,n=[Math.cos(a),Math.sin(a)];cuts.push(niche([AC+7.65*n[0],7.65*n[1]],n,.7,3.0,4.3,.3))}
// oud koor: spitsboogvensters in de sluiting en de zijmuren
cuts.push(niche([OCu,17.25],[0,1],1.7,2.6,8.0));
for(const s of [1,-1]){
  cuts.push(niche([OCu+s*3.4,15.725],[s*.805,.594],1.4,2.8,7.9));
  cuts.push(niche([OCu+s*OCh,12.4],[s,0],1.2,3.0,7.8));
}
// toren: per zijde twee galmgaten en een wijzerplaat, laag venster in de zuidwestgevel
for(const [nu,nv] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const t=[-nv,nu],c=[TC[0]+TW*nu,TC[1]+TW*nv];
  for(const a of [.55,1.85])cuts.push(niche([c[0]+a*t[0],c[1]+a*t[1]],[nu,nv],.9,11.5,13.9,.35));
  cuts.push(profile([c[0]-1.35*t[0],c[1]-1.35*t[1]],[nu,nv],1.5,[[-.25,12.0],[.3,12.0],[.3,13.5],[-.25,13.5]]));
}
cuts.push(niche([TC[0],TC[1]-TW],[0,-1],.9,4.5,6.2,.3));
// paviljoen: rij kleine vensters onder de goot, deur aan de ingangszijde
for(const u of [-2.4,-.8,.8,2.4])cuts.push(niche([PC[0]+u,PC[1]-PH],[0,-1],.6,3.6,4.5,.3));
for(const v of [-10,-8.6])cuts.push(niche([PC[0]-PH,v],[-1,0],.6,3.6,4.5,.3));
cuts.push(niche([PC[0]+PH,-9.6],[1,0],1.2,.3,2.8,.4));
// pastorie (maaiveld circa 1 m hoger dan bij de kerk): twee bouwlagen vensters, voordeur aan de pleinzijde
for(const v of [-27.5,-24,-22.5,-17.5,-15])for(const [z0,z1] of (v<-25?[[2.0,3.6]]:[[2.0,3.6],[5.2,6.8]])){cuts.push(niche([-7.8,v],[1,0],1.0,z0,z1,.3),niche([-17.2,v],[-1,0],1.0,z0,z1,.3))}
cuts.push(niche([-7.8,-20],[1,0],1.2,.9,3.5,.35),niche([-7.8,-20],[1,0],1.0,5.2,6.8,.3),niche([-17.2,-20],[-1,0],1.0,2.0,3.6,.3),niche([-17.2,-20],[-1,0],1.0,5.2,6.8,.3));
for(const u of [-14.5,-10.5])for(const [z0,z1] of [[2.0,3.6],[5.2,6.8]])cuts.push(niche([u,-29.4],[0,-1],1.0,z0,z1,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Margaritakerk Margraten',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[[0,8.4],[8,8.4],[16,8.4],[8,-8.4],[16,-8.4],[-8,18.4],[25.9,3.0],[25.9,-2.5],[-25.5,0],[-12.5,-30.1],[-6.8,-22]],
  replacesBuildings:['NL.IMBAG.Pand.0936100000002647'],
  description:'Schip van Boosten (1922-1928) met rond koor en kooromgang dwars op de middeleeuwse toren met ingesnoerde spits en het laatgotische oude koor, met pastorie; oorsprong midden in het schip op maaiveld, +X langs de as naar de ingang (zuidoost).',
  realWorld:{groundNapM:172.2,modelZeroNapM:172.0,naveRidgeNapM:189.25,naveEavesNapM:178.35,apseConeTopNapM:189.25,narthexRidgeNapM:184.0,oldChoirRidgeNapM:186.75,towerEavesNapM:187.2,spireTopNapM:200.4,pastorieRidgeNapM:184.65,lengthM:50.3,widthNaveM:15.3},
  sources:['https://nl.wikipedia.org/wiki/Sint-Margaritakerk_(Margraten)','https://www.wikidata.org/wiki/Q2199842','https://www.openstreetmap.org/way/277080277','https://monumentenregister.cultureelerfgoed.nl/monumenten/34614','https://commons.wikimedia.org/wiki/Category:H._Margarethakerk_(Margraten)','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
