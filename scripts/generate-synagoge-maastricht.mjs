// Synagoge Maastricht, Bogaardenstraat / Capucijnengang (Statenkwartier).
// Neoclassicistische synagoge van stadsbouwmeester Mathijs Hermans (1839-1840), rijksmonument 26930.
// Opbouw: een gebedszaal onder een flauw zadeldak (16,4 graden) met aan de westkant een halfronde
// apsis onder een halve kegel en het ingangsportaal met fronton; aan de straat (oost) een dwars
// voorhuis van twee bouwlagen onder een schilddak (32 graden) met nevenruimten. In het midden van de
// straatgevel loopt een steiler dwarsdak naar de gevel, die daar eindigt in een segmentboog boven het
// grote rondboogvenster met de stenen tafelen; ernaast pilasters met consoles. Op de daken een
// zeskante lichtkoepel boven de bima, een dakraam en zes witte ventilatiekappen.
// Bouwstelsel (u, v): u langs de zaalas naar de Bogaardenstraat (oost, 7,75 graden linksom van
// RD-oost, gemeten aan de gevels), v naar het noorden; oorsprong op de zaalas tegen de westgevel van
// het voorhuis, maaiveld NAP +47,47 m (3D BAG).
// Maten uit BAG (contour), AHN dsm_05m (goten, nokken, dakhellingen, kegel, kappen) en de 3D BAG
// (dakvlakken, LoD2.2); vensters, pilasters, portaal en de boog uit foto's.
import {union,hull,prism,rect,writeLandmark,scale,Manifold} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='synagoge-maastricht',B=-.3;
const TH=7.75*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[176180.063,318028.534];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=20)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// blinde rondboognis in een gevel: c op het geveloppervlak, n buitennormaal, z1 = top van de boog
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35,round=true)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],prof=[[-r,z0],[r,z0]];
  if(round){for(let k=0;k<=8;k++){const a=Math.PI*k/8;prof.push([r*Math.cos(a),z1-r+r*Math.sin(a)])}}else prof.push([r,z1],[-r,z1]);
  const p=[];for(const [a,z] of prof)for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// witte ventilatiekap: kistje met piramidedak
const vent=(cu,cv,hu,hv,z0,z1,top)=>union([prism(rect(cu-hu,cv-hv,cu+hu,cv+hv),z0,z1),hull([[cu-hu,cv-hv,z1-.01],[cu+hu,cv-hv,z1-.01],[cu+hu,cv+hv,z1-.01],[cu-hu,cv+hv,z1-.01],[cu,cv,top]])]);

// Voorhuis aan de straat: u 2,15..10,95, v ±11,47; goot 8,98 m, schilddak 32 graden (0,63), nok 11,75 m.
const EU0=2.15,EU1=10.95,EV=11.47,EAVE=8.98,HS=.63;
const front=roofed(rect(EU0,-EV,EU1,EV),[[HS,0,EAVE-HS*EU0],[-HS,0,EAVE+HS*EU1],[0,HS,EAVE+HS*EV],[0,-HS,EAVE+HS*EV]]);
// Dwarsdak boven de middentravee (v ±4,0): nok 11,4 m langs u, helling 0,5, van de nok van het schilddak tot de gevel.
const cross=roofed(rect(6.55,-4.0,EU1,4.0),[[0,-.5,11.4],[0,.5,11.4]]);
// Segmentboog op de gevel: top 11,45 m, straal 4,8 m, aanzet 9,3 m op v ±4,0; 0,9 m dik.
const ARC=[];for(let k=0;k<=24;k++){const v=-4+8*k/24;ARC.push([v,6.65+Math.sqrt(4.8*4.8-v*v)])}
const arch=hull([...ARC,[-4,B],[4,B]].flatMap(([v,z])=>[[10.05,v,z],[EU1,v,z]]));
// Pilasters op de straatgevel: op de hoeken (0,9 m) en een dubbel paar weerszijden van de middentravee
// (hart v ±4,0 en ±5,2), 0,3 m uit de gevel; de middelste vier dragen een console onder de kroonlijst
// (uitkraging onder 42 graden).
const pil=[];
const pilaster=(c,hw)=>{pil.push(prism(rect(EU1-.05,c-hw,EU1+.3,c+hw),B,8.2));
  pil.push(hull([[EU1-.05,c-hw,8.15],[EU1+.3,c-hw,8.15],[EU1-.05,c+hw,8.15],[EU1+.3,c+hw,8.15],
    [EU1-.05,c-hw-.2,8.6],[EU1+.7,c-hw-.2,8.6],[EU1-.05,c+hw+.2,8.6],[EU1+.7,c+hw+.2,8.6],
    [EU1-.05,c-hw-.2,9.05],[EU1+.7,c-hw-.2,9.05],[EU1-.05,c+hw+.2,9.05],[EU1+.7,c+hw+.2,9.05]]))};
for(const s of [1,-1]){
  pil.push(prism(rect(EU1-.05,s>0?EV-.9:-EV,EU1+.3,s>0?EV:-EV+.9),B,8.6));
  pilaster(s*4.0,.45);pilaster(s*5.2,.4);
}

// Gebedszaal: v ±7,66, goot 9,09 m, zadeldak 0,295 met nok 11,35 m op de as; schuine hoeken naar de apsis.
// Apsis: halve cilinder r 5,8 m om (-3,31, 0) (BAG-fit), halve kegel van 9,15 m tot de top 11,35 m.
const AC=-3.31,AR=5.8,HW=7.66,RID=11.35,GS=.295,CS=.38;
const a0=Math.atan2(5.75,-4.05-AC);
const arc=[];for(let k=0;k<=40;k++){const a=a0+(2*Math.PI-2*a0)*k/40;arc.push([AC+AR*Math.cos(a),AR*Math.sin(a)])}
const hallPoly=[[6.5,-HW],[6.5,HW],[-2.1,HW],[-3.2,7.12],...arc,[-3.2,-7.12],[-2.1,-HW]];
const hall=roofed(hallPoly,[[0,-GS,RID],[0,GS,RID]]).trimByPlane([1,0,0],AC);
const coneH=RID-B;
const cone=Manifold.cylinder(coneH,coneH/CS,0,160).translate([AC,0,B]);
const apse=prism(hallPoly,B,20).trimByPlane([-1,0,0],-AC).intersect(cone);
// Ingangsportaal in de apsis met fronton (goot 4,5 m, top 5,25 m, nok langs u).
const portal=roofed(rect(-11.14,-1.64,-8.6,1.64),[[0,-.457,5.25],[0,.457,5.25]],6);

// Lichtkoepel boven de bima (zeskant 2,4 x 1,6 m, AHN +0,7 m boven het dak) en dakraam bij het voorhuis.
const lantern=union([prism([[-5.3,0],[-4.7,-.8],[-3.5,-.8],[-2.9,0],[-3.5,.8],[-4.7,.8]],10.0,11.6),
  hull([[-5.3,0,11.59],[-4.7,-.8,11.59],[-3.5,-.8,11.59],[-2.9,0,11.59],[-3.5,.8,11.59],[-4.7,.8,11.59],[-4.5,0,11.95],[-3.7,0,11.95]])]);
const skylight=union([prism(rect(3.5,-1.2,5.5,1.2),10.0,11.7),hull([[3.5,-1.2,11.69],[5.5,-1.2,11.69],[5.5,1.2,11.69],[3.5,1.2,11.69],[4.0,0,12.1],[5.0,0,12.1]])]);
// Witte dakkapellen/ventilatiekappen met schilddakje: twee op de nok van het voorhuis, vier bij de hoeken
// van het schilddak (AHN-pieken van 0,7 tot 1,3 m boven het dakvlak, vorm van foto's).
const vents=[vent(6.55,5.0,.55,.65,11.0,12.1,12.5),vent(6.55,-5.0,.55,.65,11.0,12.1,12.5)];
for(const u of [3.0,10.1])for(const s of [1,-1])vents.push(vent(u,s*8.2,.5,.5,9.0,10.4,10.8));

let solid=union([front,cross,arch,...pil,hall,apse,portal,lantern,skylight,...vents]);

const cuts=[];
// Straatgevel: per zijdeel twee assen, elk een verdiept rondboogveld over twee bouwlagen met een
// rechthoekig venster beneden en een rondboogvenster boven; middentravee met verdiept boogveld en het
// grote rondboogvenster. De zijgevels van het voorhuis zijn blind (foto's).
for(const s of [1,-1]){
  for(const v of [7.0,9.3]){cuts.push(niche([EU1,s*v],[1,0],1.9,.8,8.0,.3),niche([EU1,s*v],[1,0],1.2,1.2,3.5,.6,false),niche([EU1,s*v],[1,0],1.2,4.6,7.4,.6))}
  // ingangen van de nevenruimten in de schuine hoeken naast de apsis
  const p=[-3.2,s*7.12],q=[-4.05,s*5.75],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],d=[q[0]-p[0],q[1]-p[1]],nrm=s>0?[d[1],-d[0]]:[-d[1],d[0]];
  cuts.push(niche(m,nrm,1.0,B,2.5,.35,false));
}
cuts.push(niche([EU1,0],[1,0],5.6,.6,8.95,.3));
cuts.push(niche([EU1,0],[1,0],3.4,4.4,8.3,.65));
// portaal: deur in de westgevel
cuts.push(niche([-11.14,0],[-1,0],1.5,B,2.9,.4,false));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:synagoge',solid]],catalog:{name:'Synagoge Maastricht',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[[11.9,-7],[11.9,7],[4,-12.3],[4,12.3],[8.5,-12.3],[8.5,12.3],[0,-8.5],[0,8.5],[-7.98,-4.67],[-7.98,4.67],[-12,0]],
  replacesBuildings:['NL.IMBAG.Pand.0935100000017533'],
  description:'Neoclassicistische synagoge van Mathijs Hermans (1840): gebedszaal onder zadeldak met halfronde apsis, halve kegel en ingangsportaal aan de westkant, voorhuis onder schilddak met segmentboog en rondboogvenster aan de Bogaardenstraat; oorsprong op de zaalas tegen de westgevel van het voorhuis op maaiveld, +X langs de as naar de straat (oost).',
  realWorld:{groundNapM:47.47,hallRidgeNapM:58.82,hallEavesNapM:56.56,apseEavesNapM:56.62,frontRidgeNapM:59.22,frontEavesNapM:56.45,archTopNapM:58.92,lanternTopNapM:59.42,lengthM:22.1,frontWidthM:22.94,hallWidthM:15.32,apseRadiusM:5.8},
  sources:['https://nl.wikipedia.org/wiki/Synagoge_(Maastricht)','https://monumentenregister.cultureelerfgoed.nl/monumenten/26930','https://www.openstreetmap.org/way/276240223','https://commons.wikimedia.org/wiki/Category:Synagoge_(Maastricht)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000017533','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
