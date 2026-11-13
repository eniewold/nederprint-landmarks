import {Manifold,CrossSection,union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hofkerk Hurdegaryp (hervormde kerk, 1711; rijksmonument 35655): bakstenen zaalkerk met een driezijdig gesloten
// oostkoor onder één steil pannendak (zadeldak met schilden over de koorzijden) en aan de westkant een daktoren:
// een bakstenen torenfront als risaliet in de westgevel tot vlak onder de nok, daarop een leien torenlijf met twee
// galmgaten per zijde en een vierzijdige naaldspits boven een flauwe voet. Ingang met wapenstenen in de noordgevel.
// Gebouwstelsel: u langs de nok van west (gevel, toren) naar oost (koor), -5,21 graden in RD; v naar het noorden.
const slug='hofkerk-hurdegaryp',B=-.3,O=[192234.98,581392.13],deg=-5.21,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// BAG-contour 0737100000021800 in het gebouwstelsel (tegen de klok): westgevel, zuidmuur, drie koorzijden, noordmuur.
const FP=[[-10.48,4.6],[-10.47,-4.6],[7.79,-4.61],[10.47,-1.43],[10.48,2.35],[7.81,4.61]];
// Maten in m boven maaiveld NAP +1,65 (AHN dtm_05m rond de kerk). Dak uit AHN dsm_05m (vlakfit, rms 0,11 m):
// langsdakvlakken 1,405 (54,6 graden), nok NAP +13,86; oostschild 1,50 (56 graden). Goot op de muur NAP +7,40.
const E=5.75,S=1.405,SK=1.5,OV=.3;
const edges=FP.map((p,i)=>{const q=FP[(i+1)%FP.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return {p,q,l,d:[dx/l,dy/l],n:[dy/l,-dx/l]}});
// Dakvlak per muur (behalve de westgevel): z = E + s * afstand naar binnen vanaf de muurlijn.
const planes=edges.slice(1).map((e,k)=>{const s=k===0||k===4?S:SK;return [-s*e.n[0],-s*e.n[1],E+s*(e.n[0]*e.p[0]+e.n[1]*e.p[1])]});
// Overstek van 0,3 m aan zijmuren en koor op een kraag van 45 graden; de westgevel is een topgevel zonder overstek.
const off=new CrossSection([FP]).offset(OV,'Miter',4).intersect(CrossSection.square([40,40]).translate([-10.48,-20])).toPolygons()[0];
const zFas=E-S*OV-.1,zK=zFas-OV;
const nave=trim(hull([...FP.flatMap(([u,v])=>[[u,v,B],[u,v,zK]]),...off.flatMap(([u,v])=>[[u,v,zFas],[u,v,30]])]),planes);
// Daktoren: lijf 3,8 x 3,8 m tegen de westgevel (ortho, AHN-piek van de spits op v = +0,25), kroonlijst NAP +16,15.
const T={u0:-10.48,u1:-6.68,vc:.25,h:1.9,front:-10.68,brick:11.35,top:14.45,cor:.15,skirt:15.3,sw:1.1,tip:22.65};
const sq=(h,z,u0=T.u0-(h-T.h),u1=T.u1+(h-T.h))=>[[u0,T.vc-h,z],[u1,T.vc-h,z],[u1,T.vc+h,z],[u0,T.vc+h,z]];
const tower=prism(rect(T.u0,T.vc-T.h,T.u1,T.vc+T.h),B,T.top);
// Bakstenen torenfront: risaliet 0,2 m voor de westgevel tot NAP +13,0, met een afgeschuinde dekzone.
const front=hull([...sq(T.h,B,T.front,T.u0+.01),...sq(T.h,T.brick-.2,T.front,T.u0+.01),...sq(T.h,T.brick,T.front+.2,T.u0+.01)]);
// Leien lijf steekt 0,15 m buiten het metselwerk uit op een kraag van 45 graden boven het torenfront.
const slate=hull([...sq(T.h,T.brick-.16),...sq(T.h+.15,T.brick),...sq(T.h+.15,T.top-.15)]);
const cornice=hull([...sq(T.h+.15,T.top-.3),...sq(T.h+T.cor+.15,T.top-.15),...sq(T.h+T.cor+.15,T.top)]);
// Flauwe voet van de spits (de hoekkepers lopen door tot de hoeken, zie ortho) en een vierzijdige naald.
const uc=(T.u0+T.u1)/2,sqc=(h,z)=>[[uc-h,T.vc-h,z],[uc+h,T.vc-h,z],[uc+h,T.vc+h,z],[uc-h,T.vc+h,z]];
const skirt=hull([...sqc(T.h+T.cor+.15,T.top),...sqc(T.sw,T.skirt)]);
const spire=hull([...sqc(T.sw,T.skirt-.01),[uc,T.vc,T.tip]]);
let solid=union([nave,tower,front,slate,cornice,skirt,spire]);
// Vensters, deuren en galmgaten als blinde nissen met een spitse top (rondbogen benaderd met 45 graden).
const niche=(w,z0,z1,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.3,depth])p.push([a,d,b]);return hull(p)};
// Nis op muur i (index in FP-randen) op afstand s vanaf het begin van de rand; de nis gaat naar binnen.
const onWall=(i,s,w,z0,z1,depth)=>{const e=edges[i],a=Math.atan2(e.n[0],-e.n[1])*180/Math.PI;return niche(w,z0,z1,depth).rotate([0,0,a]).translate([e.p[0]+e.d[0]*s,e.p[1]+e.d[1]*s,0])};
const cuts=[];
// Zuidmuur (rand 1, u loopt op vanaf -10,47) en noordmuur (rand 5, u loopt af vanaf 7,81): drie hoge rondboogvensters.
for(const u of [-5.5,-1,3.5]){cuts.push(onWall(1,u+10.47,1.3,1.4,4.6),onWall(5,7.81-u,1.3,1.4,4.6))}
// Westelijk deel: in de zuidmuur twee kleine vensters boven elkaar, in de noordmuur de ingang van 1711.
cuts.push(onWall(1,1.9,.9,1.5,2.5),onWall(1,1.9,.9,3.6,4.6),onWall(5,7.81+8.2,1.3,0,2.7));
// Schuine koorzijden (randen 2 en 4): elk een breed rondboogvenster; de oostzijde (rand 3) is blind.
cuts.push(onWall(2,edges[2].l/2,1.7,2.0,4.75),onWall(4,edges[4].l/2,1.7,2.0,4.75));
// Galmgaten: twee per zijde van het leien lijf.
for(const s of [-.85,.85]){
  const g=(x,y,a)=>niche(.75,12.35,13.9,.3).rotate([0,0,a]).translate([x,y,0]);
  cuts.push(g(uc+s,T.vc-T.h-.15,0),g(uc+s,T.vc+T.h+.15,180),g(T.u0-.15,T.vc+s,-90),g(T.u1+.15,T.vc+s,90));
}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Hofkerk Hurdegaryp',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0737100000021800'],
  description:'Zaalkerk uit 1711 met driezijdig gesloten koor onder een steil schilddak en een daktoren met bakstenen front, leien lijf en vierzijdige naaldspits; X langs de nok van de westgevel naar het koor.',
  realWorld:{groundNapM:1.65,eavesNapM:7.4,ridgeNapM:13.86,roofPitchDeg:54.6,towerFrontNapM:13.0,towerCorniceNapM:16.1,spireTipNapM:24.3,planM:[21.0,9.2],towerM:3.8},
  sources:['https://reliwiki.nl/index.php/Hurdegaryp,_Rijksstraatweg_54_-_Hofkerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/35655','https://commons.wikimedia.org/wiki/File:Westgevel_-_Hardegarijp_-_20100526_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zuid-oost_gevel_-_Hardegarijp_-_20100527_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Noord-oost_gevel_-_Hardegarijp_-_20100528_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Ingang_noordgevel_-_Hardegarijp_-_20100529_-_RCE.jpg','https://www.openstreetmap.org/way/277211313','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0737100000021800','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
