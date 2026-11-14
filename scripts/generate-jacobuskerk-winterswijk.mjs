import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Rooms-katholieke Jacobuskerk aan de Misterstraat 8 in Winterswijk (Gelderland), gemeentelijk monument. Driebeukige
// hallenkerk van 1867-1869 naar ontwerp van H.J. Wennekers onder één zadeldak, met de westtoren (hier aan de zuidoostkant,
// naar de Misterstraat) van G. te Riele, voltooid in 1901, met de huidige ingesnoerde spits van 1911. In 1950-1953 verbouwd en
// uitgebreid naar plannen van B.J. Koldewey met een dwarsschip onder een schilddak, een priesterkoor met een afgewolfd dak en
// een halfronde apsis, een sacristie en lage aanbouwen. Tegen de toren staan een open voorhal met drie bogen onder een
// zadeldak (zuidwest) en een veelhoekige doopkapel met een schilddakje tegen het schip (noordoost). Alles is één BAG-pand
// (0294100000379299); de pastorie ten zuiden van de toren (0294100000392982) is een eigen PDOK-pand.
// Gebouwstelsel: u langs de as van het schip (117,6 graden in RD, de richting van de BAG-langsgevels en van de nok in AHN en
// 3D BAG), van de toren (zuidoost) naar het koor (noordwest); v 90 graden linksom (west-zuidwest). RD 246460 / 443415 ligt op
// u = 0, v = 0; de as van schip, toren en koor ligt op v = -1,75. De oorsprong ligt op u = 15 op de as; het model staat in
// x = u - 15, y = v + 1,75.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) daalt van +36,9 tot +37,2 voor de toren en de voorhal via +36,0 bij het
// dwarsschip naar +35,35 tot +35,7 rond koor en sacristie (3D BAG +35,35). De modelnul ligt op +35,4, het laagste maaiveld
// rond de kerk; de voorzijde staat daardoor tot 1,5 m in het terrein.
const slug='jacobuskerk-winterswijk',G0=35.4,B=G0-.4,U0=15,V0=-1.75;
const C0=[246460,443415],A=117.6*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
// Overstek langs de goot E met een onderkant van 45 graden, afgesneden door de dakvlakken.
const eaves=(P,d,E,roofs)=>{const o=offset(P,d);return trim(hull([...at(P,E-.9),...at(o,E-.6),...at(o,E+40)]),roofs)};
const ridgeV=(K,R,vc)=>[[0,K,R-K*vc],[0,-K,R+K*vc]];   // nok langs u op v = vc
const ridgeU=(K,R,uc)=>[[K,0,R-K*uc],[-K,0,R+K*uc]];   // nok langs v op u = uc
// Dakvlak per zijde van een veelhoek (tegen de klok in): goot E op de zijde, helling k naar binnen.
const edgePlanes=(P,idx,E,k)=>idx.map(i=>{const p=P[i],q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),nI=[-t[1],t[0]];
  return [k*nI[0],k*nI[1],E-k*(p[0]*nI[0]+p[1]*nI[1])]});
const roofed=(poly,planes)=>trim(prism(poly,B,95),planes);
const up=(planes,dz)=>planes.map(([a,b,c])=>[a,b,c+dz]);

// Schip en koor (hallenkerk, BAG): u = -3,9 (voorgevel naast de toren) tot 40,65, v = -10,05 tot 6,55. Eén zadeldak met helling
// 0,95 (43,5 graden; 3D BAG 0,952, AHN 0,95) en de nok op +57,0 (3D BAG 56,9-57,0, AHN 56,9-57,1); goot +49,1 (3D BAG 49,0-49,2).
// Boven het koor eindigt het dak in een schild van 1,115 (48 graden, 3D BAG) naar de goot op u = 40,65.
const W0=-10.05,W1=6.55,VC=-1.75,K=.95,R=57.0,E=R-K*(W1-VC),NU0=-3.9,CU1=40.65;
const naveRoofs=[...ridgeV(K,R,VC),[-1.115,0,E+1.115*CU1]];
const NAVE=rect(NU0,W0,CU1,W1);
const nave=union([roofed(NAVE,naveRoofs),eaves(NAVE,[.3,.3,.3,0],E,naveRoofs)]);
// Voorgevel van het schip naast de toren: 0,7 m dik, 0,3 m boven het dak.
const frontGable=trim(box(NU0-.4,W0,NU0+.3,W1,B,95),up(naveRoofs.slice(0,2),.3));
// Dakkapellen (luchtfoto en foto 2023): twee aan elke kant, 1,1 m breed met een puntdakje van 45 graden tot +53,25.
const dormer=(u,s)=>{const vf=VC+s*(R-51.6)/K,vb=VC+s*(R-53.4)/K,p=[];
  for(const v of [vf,vb])p.push([u-.55,v,51.0],[u+.55,v,51.0],[u-.55,v,52.7],[u+.55,v,52.7],[u,v,53.25]);return hull(p)};
const dormers=[dormer(3.6,-1),dormer(12.5,-1),dormer(3.6,1),dormer(12.5,1)];

// Steunberen (BAG): 0,9 m breed, 1,05 m uit de gevel tot +42,2, dan 0,6 m tot +47,4 met een schuine kap tot +48,6.
const buttress=(u,vw,s,w=.9,D=1.05,D2=.6,z1=42.2,z2=47.4)=>{const r=(d,z)=>[[u-w/2,vw-s*.1,z],[u+w/2,vw-s*.1,z],[u-w/2,vw+s*d,z],[u+w/2,vw+s*d,z]];
  return union([hull([...r(D,B),...r(D,z1),...r(D2,z1+.5)]),hull([...r(D2,z1+.5),...r(D2,z2),[u-w/2,vw-s*.1,z2+D2*1.3+.1],[u+w/2,vw-s*.1,z2+D2*1.3+.1]])])};
const butts=[];
for(const u of [5.85,10.3])butts.push(buttress(u,W0,-1));
for(const u of [-3.3,1.36,5.8,10.33])butts.push(buttress(u,W1,1));

// Dwarsschip van 1950-1953 (BAG): u = 19,05 tot 32,4, v = -13,97 tot 10,3. Schilddak met de nok langs v op +58,9 (3D BAG 58,9,
// AHN 58,9-59,1) van v = -8,1 tot 4,45, helling 1,11 (48 graden; 3D BAG 1,12-1,125) en 1,27 op de kopse schilden; goot +51,5.
const TU0=19.05,TU1=32.4,TUC=(TU0+TU1)/2,TV0=-13.97,TV1=10.3,KT=1.11,RT=58.9,ET=RT-KT*(TU1-TUC),KH=(RT-ET)/5.85;
const tRoofs=[...ridgeU(KT,RT,TUC),[0,KH,ET+KH*(-TV0)],[0,-KH,ET+KH*TV1]];
const TR=rect(TU0,TV0,TU1,TV1);
const transept=union([roofed(TR,tRoofs),eaves(TR,[.3,.3,.3,.3],ET,tRoofs)]);
// Steunberen op de hoeken van de kopgevels (foto 1983).
for(const [u,vw,s] of [[19.5,TV0,-1],[31.95,TV0,-1],[19.5,TV1,1],[31.95,TV1,1]])butts.push(buttress(u,vw,s,.9,.8,.5,44,49.4));

// Halfronde apsis (BAG): straal 3,5 m om u = 40,75, v = -1,75; muur tot +49,2, eigen lager dak met de nok op +52,35 vanuit het
// schild van het koor (3D BAG 52,3-52,5) en een halve kegel naar de goot (3D BAG 49,2-49,8).
const AC=[40.75,VC],AR=3.5,ring=(r,z)=>{const p=[];for(let k=0;k<=12;k++){const a=-Math.PI/2+Math.PI*k/12;p.push([AC[0]+r*Math.cos(a),AC[1]+r*Math.sin(a),z])}return p};
const apseWall=prism([[40.4,VC-AR],...ring(AR,0).map(([u,v])=>[u,v]),[40.4,VC+AR]],B,49.2);
const apseRoof=hull([...ring(AR,48.9),...ring(AR+.3,49.2),[37,VC-AR-.3,49.2],[37,VC+AR+.3,49.2],[37,VC,52.35],[AC[0],VC,52.35]]);

// Sacristie ten noordoosten van het koor (BAG, 3D BAG): zadeldak met de nok langs v op u = 37,4 op +43,6, helling 0,76
// (37 graden) en een schild aan de noordoostkant; goten +41,0. Het lage stuk tussen dwarsschip en sacristie valt eronder.
const SAC=[[32.3,-9.9],[32.3,-13.25],[33.95,-13.25],[33.95,-19.5],[40.62,-19.5],[40.62,-9.9]];
const sRoofs=[[.76,0,43.6-.76*37.4],[-.76,0,43.6+.76*37.4],[0,1.06,41.0+1.06*19.5]];
const sacristy=union([roofed(SAC,sRoofs),eaves([[33.95,-19.5],[40.62,-19.5],[40.62,-9.9],[33.95,-9.9]],[.3,.3,0,0],41.0,sRoofs)]);
// Lessenaars (BAG, 3D BAG): langs het vijfde travee aan beide kanten en langs het koor aan de zuidwestkant.
const lean=(poly,plane,eaveIdx)=>union([roofed(poly,[plane]),eaves(poly,eaveIdx,40.4,[plane])]);
const leans=[lean(rect(14.25,-13.38,TU0+.2,W0+.2),[0,.55,42.1+.55*10.05],[.3,0,0,0]),
  lean(rect(14.25,W1-.2,TU0+.2,9.95),[0,-.6,42.4+.6*W1],[0,0,.3,0]),
  lean(rect(TU1-.2,W1-.2,40.2,9.8),[0,-.574,42.4+.574*W1],[0,.3,.3,0])];

// Toren (BAG, AHN, foto's 2009-2023): onderbouw u = -9,5 tot -3,9, v = -5,5 tot 1,86 met een vooruitspringend ingangsfront
// (u = -10,0, v = -4,62 tot 1,07) tot +43,4 en diagonale hoeksteunberen; middengeleding tot +57,7 met een schuine versnijding
// naar de klokkenverdieping (5,4 m in het vierkant) tot +67,3 (AHN: voet van de spits +67,1-67,5). Spits: uitgebogen voet over
// een kraag van 0,45 m, dan een achtzijdige naald met overhoekse aanzetten tot +87,8 (AHN-DSM 85,9 op 0,5 m; 55 m met kruis).
const TCu=-6.7,TCv=-1.82,BH=2.7,Z1=43.4,Z2=57.7,Z3=67.3,ZS=87.8;
const shaft=box(-9.5,-5.5,-3.9,1.86,B,Z2);
const frontis=hull([...at(rect(-10.0,-4.62,-9.4,1.07),B),...at([[-10.0,-4.62],[-10.0,1.07]],Z1),...at([[-9.4,-4.62],[-9.4,1.07]],Z1+.6)]);
const belfry=box(TCu-BH,TCv-BH,TCu+BH,TCv+BH,Z2-.5,Z3);
const setback=hull([...at(rect(-9.5,-5.5,-3.9,1.86),Z2-.1),...at(rect(TCu-BH,TCv-BH,TCu+BH,TCv+BH),Z2+.9)]);
const sq=(h,z)=>at(rect(TCu-h,TCv-h,TCu+h,TCv+h),z);
const FH=BH+.45,NH=1.8,r8=NH/Math.cos(Math.PI/8);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=(k+.5)*Math.PI/4;return [TCu+r*Math.cos(a),TCv+r*Math.sin(a),z]});
const cornice=hull([...sq(BH,Z3-.45),...sq(FH,Z3)]);
const flare=hull([...sq(FH,Z3),...sq(FH,Z3+.15),...sq(NH,Z3+1.7)]);
const needle=hull([...oct(r8,Z3+1.6),[TCu,TCv,ZS]]);
const broach=hull([...sq(NH,Z3+1.6),...oct(r8*(ZS-Z3-4.2)/(ZS-Z3-1.6),Z3+4.2)]);
// Diagonale hoeksteunberen: 1,0 m breed; 1,2 m uit de hoek tot +43,4, 0,8 m tot +57,7, op de klokkenverdieping 0,5 m tot +66,3.
const diag=(c,d,w,proj,z0,z1)=>{const t=[-d[1],d[0]],p=[];
  for(const s of [-w/2,w/2]){const q=(e)=>[c[0]+d[0]*e+t[0]*s,c[1]+d[1]*e+t[1]*s];
    p.push([...q(-.6),z0],[...q(proj),z0],[...q(-.6),z1],[...q(proj),z1-(proj+.6)*1.2])}return hull(p)};
const s2=Math.SQRT1_2,towerButts=[];
for(const [c,d] of [[[-9.5,1.86],[-s2,s2]],[[-9.5,-5.5],[-s2,-s2]]])towerButts.push(diag(c,d,1.0,1.2,B,Z1+1.4),diag(c,d,.9,.8,B,Z2+.9));
for(const [du,dv] of [[-1,1],[-1,-1],[1,1],[1,-1]])towerButts.push(diag([TCu+du*BH,TCv+dv*BH],[du*s2,dv*s2],.9,.5,Z2,Z3-.4));
const tower=union([shaft,frontis,belfry,setback,cornice,flare,needle,broach,...towerButts]);

// Voorhal ten zuidwesten van de toren (BAG; foto's 2009-2016): u = -9,5 tot -4,0, v = 1,86 tot 10,9; zadeldak met de nok langs
// v op u = -6,9 op +44,1 (3D BAG), helling 1,4 (54 graden), goten +40,5; drie bogen in de voorgevel.
const LO=rect(-9.5,1.86,-4.0,10.9),lRoofs=ridgeU(1.4,44.1,-6.9);
const loggia=union([roofed(LO,lRoofs),eaves(LO,[0,.3,0,.3],44.1-1.4*2.6,lRoofs)]);
// Doopkapel tegen het schip (BAG; foto 2023): driezijdige sluiting, goot +40,6, schilddakje van 45 graden tot +43,2.
const BAP=[[-3.42,W0+.1],[-3.42,-12.65],[-1.8,-13.42],[0,-13.42],[1.35,-12.55],[1.35,W0+.1]];
const bRoofs=[...edgePlanes(BAP,[0,1,2,3,4],40.6,1.0),[0,0,43.2]];
const baptistery=union([roofed(BAP,bRoofs),eaves(BAP,[.25,.25,.25,.25,.25,0],40.6,bRoofs)]);

// Vensters, deuren, galmgaten en bogen als blinde nissen van 0,3 tot 0,8 m; het profiel (s, z in NAP) op het gevelvlak wordt
// aan de achterkant evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
// Rondbogen zijn als spitsboog benaderd zodat ze printbaar blijven.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],deg,prof,depth=.35,front=.15)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Toren: portaal in het ingangsfront, drie blinde lisenenvelden in de middengeleding, een galmgat op elke zijde.
cuts.push(niche([-10.0,TCv],180,pointed(2.4,36.9,41.6),.6));
for(const dv of [-1.4,0,1.4])cuts.push(niche([-9.5,TCv+dv],180,pointed(.9,45.0,56.4),.3));
for(const [c,deg] of [[[TCu-BH,TCv],180],[[TCu+BH,TCv],0],[[TCu,TCv+BH],90],[[TCu,TCv-BH],-90]])cuts.push(niche(c,deg,pointed(1.4,59.8,65.8),.4));
// Voorhal: drie bogen van 2,3 m.
for(const v of [3.4,6.38,9.36])cuts.push(niche([-9.5,v],180,pointed(2.3,36.95,40.0),.8));
// Schip: één spitsboogvenster van 1,4 m per travee, boven de doopkapel en de lessenaars korter.
for(const [u,z0] of [[-1.2,43.8],[3.6,40.9],[8.1,40.9],[12.3,40.9],[16.65,43.2]])cuts.push(niche([u,W0],-90,pointed(1.4,z0,47.3)));
for(const [u,z0] of [[-.97,40.9],[3.58,40.9],[8.06,40.9],[12.3,40.9],[16.65,43.2]])cuts.push(niche([u,W1],90,pointed(1.4,z0,47.3)));
// Dwarsschip: twee paren lancetvensters in elke kopgevel (foto 1983).
for(const du of [-3.25,-1.95,1.95,3.25]){cuts.push(niche([TUC+du,TV0],-90,pointed(1.0,41.5,50.0)));cuts.push(niche([TUC+du,TV1],90,pointed(1.0,41.5,50.0)))}
// Koor boven sacristie en lessenaar, en drie vensters in de apsis.
for(const u of [34.6,38.6]){cuts.push(niche([u,W0],-90,pointed(1.2,44.2,47.6)));cuts.push(niche([u,W1],90,pointed(1.2,43.3,47.6)))}
for(const d of [-50,0,50]){const a=d*Math.PI/180;cuts.push(niche([AC[0]+AR*Math.cos(a),AC[1]+AR*Math.sin(a)],d,pointed(1.0,41.5,47.5)))}
// Doopkapel: een lancetje in elk van de drie sluitingszijden.
for(const i of [1,2,3]){const p=BAP[i],q=BAP[i+1],t=unit([q[0]-p[0],q[1]-p[1]]),deg=Math.atan2(-t[0],t[1])*180/Math.PI;
  cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],deg,pointed(.9,37.9,39.9),.3))}

const solid=union([nave,frontGable,...dormers,...butts,transept,apseWall,apseRoof,sacristy,...leans,tower,loggia,baptistery])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (gebouwstelsel, omgerekend naar het model): voor het ingangsfront en de voorhal,
// langs beide zijden van het schip, voor de doopkapel, de kopgevels van het dwarsschip, de lessenaar en de sacristie, en
// rond koor en apsis.
const gp=[[-10.8,TCv],[-10.3,6.4],[-.9,-14.2],[8.0,-11.9],[16.6,-14.1],[8.0,8.1],[25.7,-14.7],[25.7,11.0],[36.3,10.5],[37.0,-20.2],[41.4,-8.0],[45.0,VC],[41.2,5.0]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Jacobuskerk Winterswijk',origin:O,xAxis:axis,groundOffsetMetres:-.15,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0294100000379299'],
  description:'Rooms-katholieke Jacobuskerk aan de Misterstraat in Winterswijk: driebeukige hallenkerk van 1869 onder één zadeldak met steunberen, spitsboogvensters en dakkapellen, de toren van 1901 met diagonale hoeksteunberen, klokkenverdieping en ingesnoerde achtzijdige spits van 1911, de open voorhal met drie bogen en de doopkapel, en de uitbreiding van 1950-1953 met dwarsschip onder een schilddak, koor met halfronde apsis, sacristie en lessenaars; vensters als blinde nissen; oorsprong op de as van het schip 15 m achter de voorgevel naast de toren, x-as langs de as naar het koor (117,6 graden in RD, noordnoordwest), +y naar het westzuidwesten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:R,naveEavesNapM:+E.toFixed(2),naveRoofSlopeDeg:43.5,transeptRidgeNapM:RT,transeptEavesNapM:+ET.toFixed(2),apseRidgeNapM:52.35,towerCorniceNapM:Z3,spireTopNapM:ZS,lengthM:+(44.25-(-11)).toFixed(2),transeptSpanM:+(TV1-TV0).toFixed(2),built:'1867-1869 (schip), 1901 (toren), 1911 (spits), 1950-1953 (dwarsschip, koor, sacristie)'},
  sources:['https://nl.wikipedia.org/wiki/Jacobuskerk_(Winterswijk)','https://reliwiki.nl/index.php/Winterswijk,_Misterstraat_20_-_Jacobus','https://commons.wikimedia.org/wiki/Category:Jacobuskerk_(Winterswijk)','https://www.openstreetmap.org/way/47305839','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0294100000379299','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
