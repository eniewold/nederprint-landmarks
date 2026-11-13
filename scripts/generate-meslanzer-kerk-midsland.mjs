import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Meslânzer kerk Midsland (hervormde kerk, 1880-1881, ontwerp M. Daalder): eenbeukige kruiskerk met vier even hoge
// zadeldaken van 43 graden die elkaar in kilgoten snijden, topgevels aan alle vier de armen, lage portalen met een
// zadeldak tegen de oost- en westgevel, en op de zuidarm achter de ingangsgevel een vierkante, met zink beklede
// onderbouw met een open achtkante lantaarn, een kroonlijst en een achtkante spits met een uitgebogen voet.
// Gebouwstelsel: u naar het oosten (0,25 graden in RD), v naar het noorden, oorsprong in de kruising op maaiveld.
const slug='meslanzer-kerk-midsland',B=-.3,O=[148202.39,599629.87],deg=.25,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,z=40,base=B)=>trim(prism(poly,base,z),planes);
// Maten in m boven maaiveld NAP +4,3 uit BAG-contour, 3D BAG LoD2.2 en AHN dsm_05m.
const NS={w:4.87,s:-10.42,n:11.19};                  // noord-zuidarm 9,74 x 21,61 m
const EW={l:12.85,w:4.84};                            // oost-westarm 25,7 x 9,68 m
const R={eave:8.58,ridge:13.15,k:.94};                // goot NAP 12,88, nok NAP 17,45, 43 graden
const OV=.35,FA=.3;                                   // gootoverstek 0,35 m met boeiboord 0,3 m op een kraag van 45 graden
const fasc=R.eave-R.k*OV-FA, kr=fasc-OV;              // onderkant boeiboord en begin van de kraag aan de muur
// Arm met goot langs de lange zijden: hull van muur en overstek, afgesneden door de twee dakvlakken.
const arm=(L0,L1,w,alongU)=>{
  const P=(a,b)=>alongU?[a,b]:[b,a];
  const pts=[];for(const a of [L0,L1])for(const s of [-1,1]){pts.push([...P(a,s*w),B],[...P(a,s*w),kr],[...P(a,s*(w+OV)),fasc],[...P(a,s*(w+OV)),30])}
  return trim(hull(pts),alongU?[[0,-R.k,R.ridge],[0,R.k,R.ridge]]:[[-R.k,0,R.ridge],[R.k,0,R.ridge]]);
};
const nsArm=arm(NS.s,NS.n,NS.w,false), ewArm=arm(-EW.l,EW.l,EW.w,true);
// Topgevels: 0,6 m dik, 0,4 m boven het dakvlak, met hoeklisenen van 0,9 m die 0,3 m uitspringen tot de goot.
const GT=.6,GH=.4,LW=.9,LP=.3;
const gables=[
  roofed(rect(-NS.w,NS.s,NS.w,NS.s+GT),[[-R.k,0,R.ridge+GH],[R.k,0,R.ridge+GH]]),
  roofed(rect(-NS.w,NS.n-GT,NS.w,NS.n),[[-R.k,0,R.ridge+GH],[R.k,0,R.ridge+GH]]),
  roofed(rect(EW.l-GT,-EW.w,EW.l,EW.w),[[0,-R.k,R.ridge+GH],[0,R.k,R.ridge+GH]]),
  roofed(rect(-EW.l,-EW.w,-EW.l+GT,EW.w),[[0,-R.k,R.ridge+GH],[0,R.k,R.ridge+GH]]),
];
const lisenes=[];
for(const s of [-1,1]){
  lisenes.push(prism(rect(s>0?NS.w-LW:-NS.w,NS.s-LP,s>0?NS.w:-NS.w+LW,NS.s+.1),B,R.eave));       // zuidgevel
  lisenes.push(prism(rect(s>0?NS.w-LW:-NS.w,NS.n-.1,s>0?NS.w:-NS.w+LW,NS.n+LP),B,R.eave));       // noordgevel
  lisenes.push(prism(rect(EW.l-.1,s>0?EW.w-LW:-EW.w,EW.l+LP,s>0?EW.w:-EW.w+LW),B,R.eave));       // oostgevel
  lisenes.push(prism(rect(-EW.l-LP,s>0?EW.w-LW:-EW.w,-EW.l+.1,s>0?EW.w:-EW.w+LW),B,R.eave));     // westgevel
}
// Blok op de top van de oost-, west- en noordgevel (0,9 m, 0,6 m boven de top; op de zuidgevel staat de toren).
const peak=R.ridge+GH,blocks=[
  prism(rect(EW.l-.9,-.45,EW.l,.45),R.ridge-.5,peak+.6),
  prism(rect(-EW.l,-.45,-EW.l+.9,.45),R.ridge-.5,peak+.6),
  prism(rect(-.45,NS.n-.9,.45,NS.n),R.ridge-.5,peak+.6),
];
// Portalen tegen de oost- en westgevel: 2,1 x 3,3 m, zadeldak van 37 graden, nok +4,3 (AHN NAP 8,6).
const PO={u0:EW.l-.1,u1:14.93,w:1.63,ridge:4.3,k:.75};
const porches=[1,-1].map(s=>roofed(rect(s>0?PO.u0:-PO.u1,-PO.w,s>0?PO.u1:-PO.u0,PO.w),[[0,-PO.k,PO.ridge],[0,PO.k,PO.ridge]]));
// Ingangsportaal van natuursteen om de deur in de zuidgevel: 3,2 m breed, 0,3 m voor de gevel, frontonnetje tot +4,6.
const portal=roofed(rect(-1.6,NS.s-.3,1.6,NS.s+.1),[[-1,0,4.6],[1,0,4.6]]);
// Toren op de zuidarm: vierkante onderbouw 3,8 m met een afgeschuinde overgang tot +14,3 (NAP 18,6), achtkante lantaarn tot +17,3, kroonlijst op
// een kraag van 45 graden tot +18,4, spits met uitgebogen voet tot +25,4 (NAP 29,7; windvaan weggelaten).
const T={u:0,v:-7.55,hw:1.9,base:14.3,lan:17.3,ap:1.75,cap:2.35,cor:18.4};
const oct=(ap,z)=>{const r=ap/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [T.u+r*Math.cos(a),T.v+r*Math.sin(a),z]})};
const towerBase=hull([...[[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([a,b])=>[[T.u+a*T.hw,T.v+b*T.hw,9],[T.u+a*T.hw,T.v+b*T.hw,T.base-.3]]),...oct(T.ap,T.base)]);
const lantern=hull([...oct(T.ap,T.base-.05),...oct(T.ap,T.lan)]);
const cornice=hull([...oct(T.ap,T.lan-.01),...oct(T.cap,T.lan+T.cap-T.ap),...oct(T.cap,T.cor)]);
const flare=hull([...oct(2.25,T.cor-.01),...oct(1.5,T.cor+.75)]);
const spire=hull([...oct(1.5,T.cor+.74),[T.u,T.v,25.4]]);
let solid=union([nsArm,ewArm,...gables,...lisenes,...blocks,...porches,portal,towerBase,lantern,cornice,flare,spire]);
// Vensters, deuren en de roos als blinde nissen (rondbogen benaderd met een top van 45 graden, de roos als ruit).
// niche(x,y,w,z0,z1,angle): nis in de gevel met buitennormaal -y, gedraaid over angle graden.
const niche=(x,y,w,z0,z1,angle=0,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.3,depth])p.push([a,d,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const rose=(x,y,d,zc,angle=0,depth=.35)=>{const r=d/2,p=[];for(const [a,b] of [[0,zc-r],[r,zc],[0,zc+r],[-r,zc]])for(const e of [-.3,depth])p.push([a,e,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const cuts=[];
// Zuidgevel (ingang): deur, twee hoge en twee hogere smalle vensters, roos.
cuts.push(niche(0,NS.s-.3,1.6,.05,3.4,0,.7));
for(const s of [-1,1])cuts.push(niche(s*2.9,NS.s,1.45,1.9,6.0),niche(s*.95,NS.s,.95,6.5,8.7));
cuts.push(rose(0,NS.s,1.3,10.2));
// Noordgevel: deur zonder portaal, verder als de zuidgevel.
cuts.push(niche(0,NS.n,1.6,.05,3.4,180,.5));
for(const s of [-1,1])cuts.push(niche(s*2.9,NS.n,1.45,1.9,6.0,180),niche(s*.95,NS.n,.95,6.5,8.7,180));
cuts.push(rose(0,NS.n,1.3,10.2,180));
// Oost- en westgevel: twee hoge vensters naast het portaal; portaaldeur in de kopgevel, venstertjes opzij.
for(const s of [-1,1]){
  const ang=s>0?90:-90;
  for(const t of [-1,1])cuts.push(niche(s*EW.l,t*3.15,1.4,1.9,6.0,ang));
  cuts.push(niche(s*PO.u1,0,1.2,.05,2.5,ang,.5));
  cuts.push(niche((PO.u0+PO.u1)/2*s+.05*s,-PO.w,.7,.9,2.1,0,.3),niche((PO.u0+PO.u1)/2*s+.05*s,PO.w,.7,.9,2.1,180,.3));
}
// Lange zijgevels: twee vensters per armdeel van de oost-westarm, één per armdeel van de noord-zuidarm.
for(const s of [-1,1])for(const u of [7.3,10.6]){cuts.push(niche(s*u,-EW.w,1.4,1.9,6.2),niche(s*u,EW.w,1.4,1.9,6.2,180))}
for(const s of [-1,1]){const ang=s>0?90:-90;cuts.push(niche(s*NS.w,-7.65,1.4,1.9,6.2,ang),niche(s*NS.w,8.0,1.4,1.9,6.2,ang))}
// Toren: roos in de oost- en westzijde van de onderbouw (noord en zuid gaan in het dak op), rondboogopeningen boven de borstwering van de lantaarn.
for(const [a,dx,dy] of [[90,1,0],[-90,-1,0]])cuts.push(rose(T.u+dx*T.hw,T.v+dy*T.hw,1.1,12.9,a,.3));
for(let k=0;k<8;k++){const a=k*45,rad=a*Math.PI/180;cuts.push(niche(T.u+T.ap*Math.sin(rad),T.v-T.ap*Math.cos(rad),.95,15.2,16.95,a,.4))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Meslânzer kerk Midsland',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[0,-11.4],[3.5,-11.2],[0,12.0],[-15.7,0],[15.7,0],[-8.5,-5.6],[8.5,-5.6],[-8.5,5.6],[8.5,5.6],[-5.6,-8],[5.6,-8],[-5.6,8]],
  replacesBuildings:['NL.IMBAG.Pand.0093100000215528'],
  description:'Hervormde kruiskerk (1880-1881) met vier zadeldaken in kilgoten, topgevels, portalen aan oost- en westkant en een open achtkante lantaarn met spits op de zuidarm; X naar het oosten langs de oost-westarm, Y naar het noorden.',
  realWorld:{groundNapM:4.3,eavesNapM:12.88,ridgeNapM:17.45,towerBaseTopNapM:18.6,lanternCorniceNapM:22.7,spireTipNapM:29.7,dsmPeakNapM:33.5,crossPlanM:[25.7,21.6],armWidthM:9.7},
  sources:['https://www.openstreetmap.org/way/270793640','https://dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0111.php','https://commons.wikimedia.org/wiki/File:Kruiskerk_in_Midsland_op_Terschelling_-01.jpg','https://commons.wikimedia.org/wiki/File:Kruiskerk_in_Midsland_op_Terschelling_-02.jpg','https://commons.wikimedia.org/wiki/File:Kruiskerk_in_Midsland_op_Terschelling_-03.jpg','https://commons.wikimedia.org/wiki/File:Midsland_kerk_Terschelling.JPG','https://commons.wikimedia.org/wiki/File:Overzicht_noordwestgevel_met_kerktoren_en_kerkhof_-_Midsland_-_20345617_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0093100000215528','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
