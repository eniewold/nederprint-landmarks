import {union,hull,prism,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kloosterkapel van Sibrandahûs (Sijbrandahuis, Dantumadiel), Burdaarderstrjitwei 4: vroeggotisch bakstenen kerkje dat
// bij de abdij Klaarkamp hoorde (rijksmonument 11698), later hervormde kerk, aan de westkant ingekort. Eén zaal onder een
// zadeldak met een driezijdige oostsluiting onder een schilddak, een rechte westgevel met daarop een houten dakruiter
// (open galmborden, gootlijst, vierzijdige naaldspits) en een houten schuurtje tegen de zuidgevel bij de westhoek. In de
// noordgevel de ingang en een reeks spitsboog- en rondboognissen (een met een rond venster, de oostelijkste met
// tracering); in de zuidgevel twee spitsboogvensters in omlijste nissen, in beide schuine oostvlakken een spitsboogvenster.
// Gebouwstelsel: u langs de as naar het oosten (1,9 graden in RD: nok in 3D BAG 1,88, noordgevel BAG 1,62, vlakfit AHN
// noordvlak 2,1), v naar het noorden, (u, v) = (0, 0) op RD 192006,6, 591775,4 (westgevel, bij de zuidgevel). Hoogtes in
// NAP; het maaiveld langs de muren ligt op NAP +1,05 tot 1,2 (AHN dtm_05m), daarbuiten zakt de kerkhofterp naar 0,4-0,7.
// De oorsprong ligt op de as op u = 9 op NAP +1,1.
const slug='kloosterkapel-sibrandahus',deg=1.9,rad=deg*Math.PI/180,F0=[192006.6,591775.4],UM=9,VC=4.2,G0=1.1,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(F0[0]+UM*Math.cos(rad)-VC*Math.sin(rad)).toFixed(2),+(F0[1]+UM*Math.sin(rad)+VC*Math.cos(rad)).toFixed(2)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Plattegrond (BAG 1891100001640410, symmetrisch gemaakt rond de nok): zuidgevel v = -0,25, noordgevel v = 8,65, westgevel
// u = 0, langsgevels tot u = 16,1, schuine vlakken naar de oostgevel op u = 18,55 (v = 2,1 tot 6,3).
const VS=-.25,VN=8.65,UE=16.1,UA=18.55,VA0=2.1,VA1=6.3;
const plan=[[0,VS],[UE,VS],[UA,VA0],[UA,VA1],[UE,VN],[0,VN]];
// Dak (AHN dsm_05m en 3D BAG): nok op NAP +11,25 op v = 4,2 (3D BAG 11,24-11,26, DSM 11,2-11,3), helling 1,12 (48 graden;
// AHN-fit noordvlak 1,10, 3D BAG 48,4-48,6), dus de goot op NAP +6,27 in de gevel; 0,3 m overstek op een kraag van 45
// graden. De nok eindigt op u = 15,45 (3D BAG 15,38-15,52); de drie schilden van de oostsluiting lopen naar dezelfde goot
// (oostvlak 58 graden, 3D BAG 59; schuine vlakken 54 graden, 3D BAG 55-56).
const R=11.25,S=1.12,UR=15.45,EAVE=R-S*(VN-VC),OV=.3,EO=EAVE-S*OV;
const edges=plan.map((p,i)=>[p,plan[(i+1)%plan.length]]);
const outward=([[x0,y0],[x1,y1]])=>{const l=Math.hypot(x1-x0,y1-y0);return [(y1-y0)/l,-(x1-x0)/l]};
const roofPlanes=edges.filter(([p,q])=>!(p[0]===0&&q[0]===0)).map(e=>{const n=outward(e),d=(e[0][0]-UR)*n[0]+(e[0][1]-VC)*n[1],s=(R-EAVE)/d;
  return [-s*n[0],-s*n[1],R+s*(n[0]*UR+n[1]*VC)]});
// Overstek: elke gevel 0,3 m naar buiten behalve de westgevel (geen overstek aan de topgevel).
const offsetPlan=plan.map((p,i)=>{const e0=edges[(i+plan.length-1)%plan.length],e1=edges[i],d0=e0[0][0]===0&&e0[1][0]===0?0:OV,d1=e1[0][0]===0&&e1[1][0]===0?0:OV;
  const n0=outward(e0),n1=outward(e1),t0=[e0[1][0]-e0[0][0],e0[1][1]-e0[0][1]],t1=[e1[1][0]-e1[0][0],e1[1][1]-e1[0][1]];
  const a=[e0[0][0]+n0[0]*d0,e0[0][1]+n0[1]*d0],b=[e1[0][0]+n1[0]*d1,e1[0][1]+n1[1]*d1],den=t0[0]*t1[1]-t0[1]*t1[0];
  const k=((b[0]-a[0])*t1[1]-(b[1]-a[1])*t1[0])/den;return [a[0]+k*t0[0],a[1]+k*t0[1]]});
const walls=prism(plan,B,EO),kraag=hull([...ring3(plan,EO-OV),...ring3(offsetPlan,EO)]);
const roof=trim(prism(offsetPlan,EO,R+1),roofPlanes);
// Dakruiter (DSM: hoge punten op u = 0-2,3, v = 3,0-5,8; foto's van het noordwesten en zuiden): houten romp van 2,3 m in
// het vierkant met de westzijde in het vlak van de westgevel, tot NAP +11,8; een gootlijst met 0,3 m overstek op een kraag
// tot NAP +12,3 en een vierzijdige naaldspits met een voet van 2,1 m tot NAP +15,1 (3D BAG-nok 15,08, DSM 14,3 halverwege).
const DW=1.15,DU=1.15,sq=(h,z)=>ring3([[DU-h,VC-h],[DU+h,VC-h],[DU+h,VC+h],[DU-h,VC+h]],z);
const turret=union([prism([[0,VC-DW],[2*DU,VC-DW],[2*DU,VC+DW],[0,VC+DW]],R-1.5,11.8),hull([...sq(DW,11.8),...sq(DW+OV,12.1)]),
  prism([[DU-DW-OV,VC-DW-OV],[DU+DW+OV,VC-DW-OV],[DU+DW+OV,VC+DW+OV],[DU-DW-OV,VC+DW+OV]],12.1,12.3),hull([...sq(1.05,12.3),[DU,VC,15.1]])]);
// Schuurtje (BAG, 3D BAG, foto uit het zuidwesten): houten aanbouw u = 0,65-4,45, v = -1,6 tot de zuidgevel, lessenaarsdak
// van NAP +3,6 tegen de gevel naar +3,33 aan de buitenkant.
const shed=trim(prism([[.65,-1.6],[4.45,-1.6],[4.45,VS+.05],[.65,VS+.05]],B,4),[[0,.19,3.6+.19*.2]]);
// Blinde nissen: spitsboog (45 graden) of rechthoekig; breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de
// gevel; n is de buitennormaal. Hoogtes boven het maaiveld (h0, h1).
const niche=(x,y,w,h0,h1,n,depth=.4,square=false)=>{const r=w/2,z0=G0+h0,z1=G0+h1,p=[];for(const [a,b] of square?[[-r,z0],[r,z0],[r,z1],[-r,z1]]:[[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const N_=[0,1],S_=[0,-1],cuts=[];
// Noordgevel (foto's uit het noordwesten en noordoosten), van west naar oost: ingang in een spitsboognis tot 4,1 m, een
// spitsboognis met het ronde venster (2,4-4,4 m), een rondboognis tot 2,9 m en de grote spitsboognis met tracering
// (0,5-4,6 m); de posities langs de gevel zijn uit de schuine foto's geschat.
cuts.push(niche(2.0,VN,1.5,-.3,4.1,N_),niche(5.0,VN,1.4,2.4,4.4,N_),niche(8.0,VN,1.1,-.3,2.9,N_),niche(12.0,VN,2.0,.5,4.6,N_));
// Zuidgevel: twee spitsboogvensters in omlijste nissen van 1,3 m, 1,8-4,0 m boven het maaiveld (foto's uit het zuiden).
cuts.push(niche(5.2,VS,1.3,1.8,4.0,S_),niche(8.4,VS,1.3,1.8,4.0,S_));
// Schuine oostvlakken: elk een spitsboogvenster midden in het vlak; noordoost in een diepe nis tot 4,6 m, zuidoost 1,4 m
// breed, 1,9-4,5 m (foto's uit het zuidoosten en noordoosten).
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
cuts.push(niche(...mid(plan[1],plan[2]),1.4,1.9,4.5,outward(edges[1])),niche(...mid(plan[3],plan[4]),1.8,1.0,4.6,outward(edges[3])));
const solid=union([walls,kraag,roof,turret,shed]).subtract(union(cuts)).translate([-UM,-VC,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,75 m buiten de gevels: drie langs elke langsgevel (zuid voorbij het schuurtje), twee voor de
// westgevel, voor de oostgevel en de twee schuine oostvlakken.
const gp=(u,v)=>[+(u-UM).toFixed(2),+(v-VC).toFixed(2)];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Kloosterkapel Sibrandahûs',origin:O,xAxis:axis,groundOffsetMetres:-.45,
  groundSamplePoints:[gp(2,VN+.7),gp(8,VN+.7),gp(14,VN+.7),gp(2.5,-2.3),gp(7,VS-.7),gp(13,VS-.7),gp(-.7,1.5),gp(-.7,6.9),gp(UA+.7,VC),gp(17.8,.3),gp(17.8,8.1)],
  replacesBuildings:['NL.IMBAG.Pand.1891100001640410'],
  description:'Kloosterkapel van Sibrandahûs (Dantumadiel): vroeggotisch bakstenen kerkje van de abdij Klaarkamp, aan de westkant ingekort, met een zaal onder een zadeldak, een driezijdige oostsluiting onder een schilddak, een houten dakruiter met naaldspits op de westgevel en een houten schuurtje tegen de zuidgevel; X langs de as naar het oosten, Y naar het noorden, oorsprong op de as 9 m achter de westgevel op het maaiveld.',
  realWorld:{groundNapM:G0,eavesNapM:+EAVE.toFixed(2),ridgeNapM:R,roofPitchDeg:48.2,planM:[UA,VN-VS],turretM:[2.3,2.3],turretCorniceNapM:12.3,turretTopNapM:15.1,monument:11698,built:'circa 1300'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/11698','https://commons.wikimedia.org/wiki/Category:Kloosterkapel,_Sibrandah%C3%BBs','https://www.openstreetmap.org/way/45046898','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1891100001640410','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
