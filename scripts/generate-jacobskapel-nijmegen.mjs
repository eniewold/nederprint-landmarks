import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Jacobskapel of Glashuis, Glashuis 4 in de benedenstad van Nijmegen; rijksmonument 31128.
// Bakstenen kapel van omstreeks 1438 van het verdwenen Sint-Jacobsgasthuis (BAG-bouwjaar 1400), gerestaureerd in 1965 door
// ir. G.J. Deur. Een kort schip van 7,2 m onder een steil zadeldak, een driezijdige koorsluiting onder een dak met drie
// schilden, steunberen met versnijdingen op de koorhoeken en langs de noordgevel, spitsboogvensters in de koorzijden, een
// schoorsteen op de westelijke topgevel en een dakkapel op het zuidelijke dakvlak. Vrijstaand op het pleintje Glashuis;
// het hele gebouw is één BAG-pand (0268100000009723).
// Gebouwstelsel: u langs de nok naar het koor (-21,8 graden in RD: de BAG-langsgevels, en de nok in de 3D BAG ligt in dit
// stelsel van west tot oost op dezelfde v = 0,25), v 90 graden linksom (noordnoordoost); (u, v) = (0, 0) op RD
// 187545,0 / 428989,6. De oorsprong van het model ligt op (u, v) = (1,6, 0,25) midden in het schip.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt aan de west- en zuidzijde op NAP +13,8 en zakt naar het noordoosten tot
// +13,53; de modelnul ligt op het laagste punt, NAP +13,55.
const slug='jacobskapel-nijmegen',G0=13.55,B=G0-.3,U0=1.6,V0=.25;
const C0=[187545.0,428989.6],A=-21.8*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};

// Plattegrond (BAG, steunberen weggelaten en symmetrisch om de nok gelegd): zuidgevel v = -3,36, noordgevel v = 3,86 (7,22 m),
// westgevel schuin van u = -2,55 (zuid) naar -3,10 (noord), koor vanaf u = 4,36 met twee schuine zijden van 2,81 m onder
// 42 graden en een oostzijde van 3,46 m op u = 6,45.
const RV=.25,HW=3.61,UC=4.36,UE=6.45,HE=1.73;
const P=[[-2.55,RV-HW],[UC,RV-HW],[UE,RV-HE],[UE,RV+HE],[UC,RV+HW],[-3.10,RV+HW]];
// Dak: zadeldak met de nok op v = 0,25 en NAP +24,8 (AHN 24,4-24,8 over de hele lengte, 3D BAG 24,66-24,88) en helling 1,31
// (52,6 graden; AHN-vlakken 1,34 en 1,29, 3D BAG 1,38 en 1,29). De goot steekt 0,3 m uit en ligt rondom op dezelfde hoogte
// (NAP +19,68; AHN 19,7-20,0 net buiten de gevel). Het koordak heeft drie schilden die met de dakvlakken van het schip in één
// top op de nok samenkomen, op u = 4,05 (AHN: de nok zakt vanaf u = 4,0); daardoor is het oostschild steiler (62 graden, AHN
// 1,8-1,9) en zijn de schuine schilden 58 graden (3D BAG 1,64).
const RZ=24.8,K=1.31,OV=.3,UA=4.05,E=RZ-K*(HW+OV);
const planes=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
for(const i of [1,2,3]){const p=P[i],q=P[i+1],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  const d=(p[0]-UA)*n[0]+(p[1]-RV)*n[1]+OV,s=(RZ-E)/d;planes.push([-s*n[0],-s*n[1],RZ+s*(UA*n[0]+RV*n[1])])}
// Overstek langs de goten, niet langs de westelijke topgevel.
const PG=offset(P,[OV,OV,OV,OV,OV,0]);
const body=trim(prism(P,B,40),planes);
// Gootlijst: een kraag van 45 graden van de muur (0,55 m onder de goot) naar de overstekrand, met een rand van 0,25 m.
const eaves=trim(hull([...at(P,E-.55),...at(PG,E-.25),...at(PG,E+6)]),planes);

// Schoorsteen op de westelijke topgevel, op de nok (AHN: NAP +25,6-25,9 op u = -3,0..-2,5, v = 0..0,5; foto's en de
// reconstructietekening op het naambord): 0,9 bij 0,9 m tot NAP +25,9.
const chimney=prism([[-2.8,RV-.45],[-1.9,RV-.45],[-1.9,RV+.45],[-2.83,RV+.45]],B,25.9);
// Dakkapel op het zuidelijke dakvlak bij de westgevel (luchtfoto; reconstructietekening op het naambord; AHN 0,9 m boven het
// dakvlak op u = -1,0..-0,5, v = -3): 1,3 m breed, voorzijde op v = -2,75, wanden tot NAP +21,55 en een eigen zadeldakje tot
// +22,15 dat in het grote dakvlak loopt.
const DU=-.6,dormer=trim(prism([[DU-.65,-2.75],[DU+.65,-2.75],[DU+.65,-.5],[DU-.65,-.5]],B,30),[[.92,0,22.15-.92*DU],[-.92,0,22.15+.92*DU]]);

// Steunberen (foto's 1965-1980 en 2012-2020, BAG-uitsprongen): 0,7 m breed, aan de voet 0,85 m uit de gevel; versnijdingen van
// 45 graden op NAP +15,5 (naar 0,6 m) en +17,4 (naar 0,4 m) en een afdekking van 45 graden tot tegen de muur op NAP +19,0. Op de
// vier hoeken van het koor staan ze schuin (op de bissectrice), langs de noordgevel staat er een haaks op u = 0,35. De zuidgevel
// heeft alleen de koorhoekbeer (BAG).
const STEPS=[[.85,15.5],[.6,17.4],[.4,18.6]];
const buttress=([u,v],deg,w=.7)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],parts=[];
  const pt=(e,s,z)=>[u+e*n[0]+s*t[0],v+e*n[1]+s*t[1],z];
  STEPS.forEach(([D,z],k)=>{const Dn=k+1<STEPS.length?STEPS[k+1][0]:0,zt=z+(D-Dn),p=[];
    for(const s of [-w/2,w/2])p.push(pt(-.6,s,B),pt(D,s,B),pt(D,s,z),pt(Dn,s,zt),pt(-.6,s,zt));parts.push(hull(p))});
  return union(parts)};
const nrm=i=>{const p=P[i],q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]);return Math.atan2(-t[0],t[1])*180/Math.PI};
const bis=(i,j)=>{const a=nrm(i)*Math.PI/180,b=nrm(j)*Math.PI/180;return Math.atan2(Math.sin(a)+Math.sin(b),Math.cos(a)+Math.cos(b))*180/Math.PI};
const buttresses=[buttress(P[1],bis(0,1)),buttress(P[2],bis(1,2)),buttress(P[3],bis(2,3)),buttress(P[4],bis(3,4)),
  buttress([.35,RV+HW],90,.6)];

// Vensters, deuren en nissen als blinde nissen van 0,35 m; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt. Spitsbogen
// van 90 graden.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const mid=i=>{const p=P[i],q=P[(i+1)%P.length];return [(p[0]+q[0])/2,(p[1]+q[1])/2]};
const along=(i,f)=>{const p=P[i],q=P[(i+1)%P.length];return [p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f]};
const cuts=[];
// Koor: in elk van de drie zijden een spitsboogvenster van 1,25 m van NAP +15,85 tot +18,8 (foto 1979 recht op het koor,
// geschaald op het AHN-maaiveld en de goot).
for(const i of [1,2,3])cuts.push(niche(mid(i),nrm(i),pointed(1.25,15.85,18.8)));
// Zuidgevel (reconstructietekening op het naambord): een venster van 1,3 m naast het koor en een deur van 1,2 m bij de
// westgevel tot NAP +16,3.
cuts.push(niche([2.3,RV-HW],-90,pointed(1.3,15.85,18.8)),niche([-1.2,RV-HW],-90,pointed(1.2,B+.3,16.3),.4));
// Noordgevel: een venster van 1,3 m in elk van de twee vakken tussen westgevel, steunbeer en koor (aangenomen gelijk aan de
// zuidgevel).
cuts.push(niche([2.35,RV+HW],90,pointed(1.3,15.85,18.8)),niche([-1.45,RV+HW],90,pointed(1.3,15.85,18.8)));
// Westgevel: een blinde boog van 1,6 m tot NAP +17,6 van de doorgang naar het verdwenen gasthuis en een venstertje van 0,9 m in
// de top van +20,6 tot +22,0 (aangenomen).
cuts.push(niche(along(5,.5),nrm(5),pointed(1.6,B+.3,17.6),.35),niche(along(5,.5),nrm(5),pointed(.9,20.6,22.0),.3));

const solid=union([body,eaves,chimney,dormer,...buttresses]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (modelcoördinaten): langs de zuidgevel, voor het koor, langs de noordgevel en voor
// de westgevel.
const gp=[[-1.8,-4.2],[.8,-4.2],[3.2,-4.2],[5.75,-3.4],[7.3,.25],[5.75,3.9],[3.0,4.7],[-.7,4.7],[-2.3,4.7],[-3.85,2.6],[-3.55,-1.6]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kapel',solid]],catalog:{name:'Sint-Jacobskapel Nijmegen',origin:O,xAxis:axis,groundOffsetMetres:-.4,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0268100000009723'],
  description:'Sint-Jacobskapel (Glashuis, omstreeks 1438) aan het Glashuis in Nijmegen: bakstenen kapel met een kort schip onder een steil zadeldak, driezijdige koorsluiting onder drie schilden, schuine steunberen met versnijdingen op de koorhoeken en een steunbeer langs de noordgevel, spitsboogvensters, deur en nissen als blinde nissen, gootlijst, schoorsteen op de westelijke topgevel en een dakkapel op het zuidelijke dakvlak; oorsprong midden in het schip, x-as langs de nok naar het koor.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:RZ,eavesNapM:+E.toFixed(2),chimneyTopNapM:25.9,dormerTopNapM:22.15,naveM:[6.9,7.22],choirDepthM:2.09,roofSlopeDeg:52.6,built:'omstreeks 1438 (BAG-bouwjaar 1400), gerestaureerd 1965'},
  sources:['https://nl.wikipedia.org/wiki/Sint-Jacobskapel_(Nijmegen)','https://monumentenregister.cultureelerfgoed.nl/monumenten/31128','https://reliwiki.nl/index.php/Nijmegen,_Glashuis_4_-_St._Jacobskapel','https://www.wikidata.org/wiki/Q2042022','https://commons.wikimedia.org/wiki/Category:Sint-Jacobskapel_(Nijmegen)','https://commons.wikimedia.org/wiki/File:Nijmegen_2026_117.jpg','https://www.openstreetmap.org/way/280756387','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0268100000009723','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
