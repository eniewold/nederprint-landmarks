import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Verschijning van de Onbevlekte Maagd (Onze-Lieve-Vrouw van Lourdeskerk), Gerard Bruningstraat 4, Heerlen-Molenberg: rooms-katholieke
// kerk uit 1926 (geconsacreerd 1935) van C. en J. Franssen, geen rijksmonument. Driebeukige, kruisvormige basiliek van baksteen in
// romaniserende stijl met leien daken: schip en dwarsschip met zadeldaken van 41° en dezelfde noklijn, zijbeuken met lessenaarsdaken
// van 30°, een dakruiter op de kruising, aan de oostkant twee slanke vierkante torens met tentdaken (klokken in dakkapelletjes) naast
// het koor, een halfronde apsis met blinde bogen en twee kleine halfronde absidiolen aan de zijbeuken. Lage portaaltjes in de hoeken van
// zijbeuken en dwarsschip, een sacristie met schilddak tegen de zuidelijke toren, steunbeerachtige lisenen langs de zijbeuken.
// Stelsel: u langs de nok van schip en koor naar het oosten, 5,0° vanaf oost (BAG-gevels 4,7..5,3°, AHN-nok constant op v 1,25);
// v haaks naar het noorden; het bouwstelsel heeft (0, 0) op RD 197800 / 321557, de oorsprong van het model ligt op de kruising
// (u 6,2, v 1,2) = RD 197806,07 / 321558,74. z boven NAP +139,0 (AHN-DTM 138,9..139,1 aan de noordkant, 139,4..139,6 aan de zuid- en
// oostkant).
const slug='verschijning-van-de-onbevlekte-maagd-heerlen',B=-0.3,G=139.0,F0=[197800,321557],ANG=5*Math.PI/180,UC=6.2,VC=1.2;
const ca=Math.cos(ANG),sa=Math.sin(ANG);
const O=[+(F0[0]+UC*ca-VC*sa).toFixed(2),+(F0[1]+UC*sa+VC*ca).toFixed(2)],axis=[+ca.toFixed(6),+sa.toFixed(6)];
const nap=z=>z-G;
// Prisma op een veelhoek, afgesneden door dakvlakken z = a u + b v + c.
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const ridgeV=(R,k,vc=VC)=>[[0,k,R-k*vc],[0,-k,R+k*vc]];   // zadeldak met de nok langs u op v = vc
const ridgeU=(R,k,uc=UC)=>[[k,0,R-k*uc],[-k,0,R+k*uc]];   // zadeldak met de nok langs v op u = uc

// Schip en koor (één middenschip van u -24,6 tot de koorgevel op 20,5): muren van de lichtbeuk op v ±5,6 (BAG-voorsprong van de
// westgevel 11,2 m breed), zadeldak van 41,3° (AHN 0,88 per m) met de nok op NAP +157,8 (AHN 157,7..157,9, 3D BAG 157,87).
const W=5.6,K=0.88,R=nap(157.8),E=R-K*W;
const vessel=roofed(rect(-24.6,VC-W,20.5,VC+W),ridgeV(R,K));
// Kroonlijst met rondboogfries onder de goot: 0,35 m uitkragend op een kraag van 45°.
const corniceU=(u0,u1,s,w=W,r=R,k=K)=>{const zW=r-k*w,zO=zW-k*.35,pts=[];for(const u of [u0,u1])pts.push([u,VC+s*(w-.1),zW],[u,VC+s*(w-.1),zO-.47],[u,VC+s*(w+.35),zO],[u,VC+s*(w+.35),zO-.12]);return hull(pts)};
const cornices=[corniceU(-24.6,20.5,1),corniceU(-24.6,20.5,-1)];
// Zijbeuken (BAG-buitenmuren v -8,9 en 11,1): lessenaarsdaken van 30° (AHN 0,58 per m, 3D BAG 31°) van NAP +148,85 tegen de lichtbeuk
// tot +146,3 aan de buitenmuur; ze lopen door langs het koor tot de absidiolen.
const WA=10.0,KA=0.58,RA=nap(148.85)+KA*W;
const aisles=roofed(rect(-24.6,VC-WA,20.45,VC+WA),ridgeV(RA,KA));
// Lisenen tussen de traveeën van de zijbeuken (zes traveeën van 4,2 m) en op de hoeken.
const BAY=4.2,bays=[0,1,2,3,4,5].map(i=>-24.6+BAY*(i+.5));
const lisenes=[];for(const u of [-24.3,...[1,2,3,4,5].map(i=>-24.6+BAY*i)])for(const s of [1,-1])lisenes.push(prism(rect(u-.3,VC+s*WA,u+.3,VC+s*(WA+.3)),B,nap(145.9)));
// Dwarsschip (BAG-armen u 0,7..11,6, tot v -13,7 en 15,9): even hoog als het schip, nok langs v op u 6,2 (AHN 157,65..157,8),
// helling 42° (AHN 0,9 per m), muren op u ±5,6 vanaf de nok; puntgevels met een borstwering van 0,3 m boven het dak.
const WT=5.6,KT=0.9,RT=nap(157.8),LT=14.75;
const transept=roofed(rect(UC-WT,VC-LT,UC+WT,VC+LT),ridgeU(RT,KT));
const corniceV=(v0,v1,s)=>{const zW=RT-KT*WT,zO=zW-KT*.35,pts=[];for(const v of [v0,v1])pts.push([UC+s*(WT-.1),v,zW],[UC+s*(WT-.1),v,zO-.47],[UC+s*(WT+.35),v,zO],[UC+s*(WT+.35),v,zO-.12]);return hull(pts)};
const tCornices=[corniceV(VC-LT,VC+LT,-1),corniceV(VC-LT,VC+LT,1)];
const gables=[
  roofed(rect(-25.0,VC-W,-24.3,VC+W),ridgeV(R+.3,K)),                                    // westgevel, 0,4 m voor de zijbeuken
  roofed(rect(20.1,VC-W,20.5,VC+W),ridgeV(R+.3,K)),                                      // koorgevel boven de apsis
  roofed(rect(UC-WT,VC+LT-.4,UC+WT,VC+LT),ridgeU(RT+.3,KT)),                             // noordelijke dwarsschipgevel
  roofed(rect(UC-WT,VC-LT,UC+WT,VC-LT+.4),ridgeU(RT+.3,KT)),                             // zuidelijke dwarsschipgevel
  prism(rect(19.6,VC-.45,20.5,VC+.45),nap(156.5),nap(158.7)),                             // schoorsteen op de top van de koorgevel (AHN 158,5)
];
// Dakruiter op de kruising (AHN-top 163,9): achtkante lantaarn van 1,9 m, kraag van 45° en een achtkante naald.
const C8=(r,z)=>ring3(circle([UC,VC],r,8,Math.PI/8),z);
const fleche=[prism(circle([UC,VC],.95,8,Math.PI/8),nap(156.5),nap(159.65)),hull([...C8(.95,nap(159.45)),...C8(1.15,nap(159.7))]),hull([...C8(1.15,nap(159.65)),[UC,VC,nap(163.8)]])];
// Dakkapelletjes op het schip (AHN-pieken van 1,1 m boven het dakvlak op u -15,5 en -5,8, aan beide kanten, ook op de RCE-foto).
const dormer=(u,s)=>{const f=4.5,zf=R-K*f,zr=nap(155.5),vb=(R-zr)/K;return hull([[u-.6,VC+s*f,zf],[u+.6,VC+s*f,zf],[u-.6,VC+s*f,nap(154.6)],[u+.6,VC+s*f,nap(154.6)],[u,VC+s*f,zr],[u,VC+s*vb,zr],[u-.6,VC+s*vb,zr-.25],[u+.6,VC+s*vb,zr-.25]])};
const dormers=[-15.5,-5.8].flatMap(u=>[dormer(u,1),dormer(u,-1)]);

// Torens in de hoeken van dwarsschip en koor (AHN: spits op u 13,5 en v -10,6 en 13,1, dus symmetrisch om v 1,2): vierkant van 4,6 m tot
// NAP +164,0 (AHN-dakvoet 163,8..164,2), een kraag van 45° onder de dakvoet en een vierkant tentdak tot +173,3 (AHN 173,2 en 173,4);
// op elk dakvlak een dakkapelletje met de klok (foto's van het noordwesten en noordoosten).
const TU=13.55,TD=11.85,TH=2.3,TE=nap(164.0),TA=nap(173.3);
const sq=(c,h,z)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h).map(([x,y])=>[x,y,z]);
const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
const tower=c=>{const parts=[prism(rect(c[0]-TH,c[1]-TH,c[0]+TH,c[1]+TH),B,TE),hull([...sq(c,TH,TE-.3),...sq(c,TH+.25,TE-.05)]),hull([...sq(c,TH+.25,TE-.1),[c[0],c[1],TA]])];
  for(const [nx,ny] of DIRS){const t=[-ny,nx],p=(d,s,z)=>[c[0]+nx*d+t[0]*s,c[1]+ny*d+t[1]*s,z],pts=[];
    for(const d of [1.2,TH+.15])pts.push(p(d,-.75,TE-.1),p(d,.75,TE-.1),p(d,-.75,TE+1.3),p(d,.75,TE+1.3),p(d,0,TE+2.05));parts.push(hull(pts))}
  return parts};
const TN=[TU,VC+TD],TS=[TU,VC-TD];
const towers=[...tower(TN),...tower(TS)];

// Apsis (AHN: halfrond tot u 25,3, v -3,5..6,2): straal 4,8 m om (20,5, 1,2), muur tot NAP +150,0, kraag met boogfries en een kegeldak
// van 43° tot +154,95 tegen de koorgevel (AHN 154,6 bij u 21 tot 151,0 bij u 24,5; 3D BAG 149,9..154,4).
const AC=[20.5,VC],AR=4.8,RG=(c,r,z,n=32)=>ring3(circle(c,r,n),z);
const apse=[prism(circle(AC,AR,32),B,nap(150.0)),hull([...RG(AC,AR,nap(149.95)),...RG(AC,AR+.2,nap(150.2))]),hull([...RG(AC,AR+.2,nap(150.15)),[AC[0],AC[1],nap(154.95)]])];
// Absidiolen aan de zijbeuken (BAG-bogen tot u 22,5..22,8, straal 2,2 m om v 1,2 ± 7,5): muren tot NAP +144,5, kegeldaken tot +146,15
// (AHN 146,5 tegen de zijbeuk, 144,7 bij de goot).
const SA=[[20.45,VC+7.5],[20.45,VC-7.5]];
const apsidioles=SA.flatMap(c=>[prism(circle(c,2.2,24),B,nap(144.5)),hull([...RG(c,2.2,nap(144.45),24),[c[0],c[1],nap(146.15)]])]);

// Sacristie tegen de zuidelijke toren (BAG u 11,35..23,9, v -18,95..-12,65): schilddak van 42° (3D BAG 41°) met goten op NAP +144,0
// en de nok op +146,8 (AHN 146,7).
const hip=(u0,v0,u1,v1,e,k)=>roofed(rect(u0,v0,u1,v1),[[0,k,e+k*-v0],[0,-k,e+k*v1],[k,0,e-k*u0],[-k,0,e+k*u1]]);
const sacristy=hip(11.35,-18.95,23.9,-12.65,nap(144.0),0.89);
// Portaaltjes in de hoeken van zijbeuk en dwarsschip (BAG u -1,75..0,7 tot v 15,3 en -13,0): lessenaarsdak tegen het dwarsschip van
// NAP +142,4 tot +144,4 (AHN 142,9..143,7) met een schild aan de kopse kant; lage aanbouw aan de zuidelijke zijbeuk (BAG u -12,7..-9,1,
// AHN 142,1..142,5).
const porchN=roofed(rect(-1.75,VC+9.9,0.7,VC+14.1),[[0.8,0,nap(142.4)+0.8*1.75],[0,-0.8,nap(142.4)+0.8*(VC+14.1)]]);
const porchS=roofed(rect(-1.75,VC-14.1,0.7,VC-9.9),[[0.8,0,nap(142.4)+0.8*1.75],[0,0.8,nap(142.4)-0.8*(VC-14.1)]]);
const annex=roofed(rect(-12.73,-10.17,-9.09,VC-WA+.2),[[0,0.6,nap(142.55)+0.6*(-(VC-WA))]]);

let solid=union([vessel,...cornices,aisles,...lisenes,transept,...tCornices,...gables,...fleche,...dormers,...towers,...apse,...apsidioles,sacristy,porchN,porchS,annex]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; spitse top (rondbogen benaderd) of recht, met een plafond dat
// onder 45° de muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.35,out=.1,arch='pointed'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch==='pointed'?[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
// Rond venster (oculus) als achthoekige nis met een plafond onder 45°.
const oculus=(c,n,r,zc,{depth=.35,out=.1}={})=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<8;k++){const a=Math.PI/8+k*Math.PI/4,s=r*Math.cos(a),dzr=r*Math.sin(a);
  for(const [dd,dz] of [[-out,out],[depth,-depth]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,zc+dzr+(dzr>0?dz:0)])}return hull(pts)};
const N=[0,1],S=[0,-1],EA=[1,0],WE=[-1,0],cuts=[];
// Lichtbeuk: per travee twee rondboogvensters (RCE-foto: zes paren aan het schip, twee aan het koor), aan beide kanten.
for(const u of [...bays,13.97,18.32])for(const [s,n] of [[1,N],[-1,S]])for(const du of [-.55,.55])cuts.push(opening([u+du,VC+s*W],n,.8,nap(149.4),nap(151.7)));
// Zijbeuken: één rondboogvenster per travee, niet achter de lage aanbouw aan de zuidkant; koorzijbeuken: één venster.
for(const u of [...bays,18.1])for(const [s,n] of [[1,N],[-1,S]]){if(s<0&&u>-12.8&&u<-9)continue;cuts.push(opening([u,VC+s*WA],n,1.1,nap(140.8),nap(144.3)))}
// Westgevel: rondboogportaal, drielicht erboven en de ronde vensters in de kopgevels van de zijbeuken (foto van het westen).
cuts.push(opening([-25.0,VC],WE,2.4,nap(139.3),nap(143.6),{depth:.6}));
for(const dv of [-1.5,0,1.5])cuts.push(opening([-25.0,VC+dv],WE,1.1,nap(145.2),nap(dv?150.2:150.8)));
for(const s of [1,-1])cuts.push(oculus([-24.6,VC+s*7.8],WE,.7,nap(143.6)));
// Dwarsschipgevels: drielicht en een oculus in de top; westwanden van de armen: een venster boven het portaaltje.
for(const [s,n] of [[1,N],[-1,S]]){for(const du of [-1.4,0,1.4])cuts.push(opening([UC+du,VC+s*LT],n,1.0,nap(142.8),nap(du?148.4:149.0)));
  cuts.push(oculus([UC,VC+s*LT],n,.7,nap(151.2)),opening([UC-WT,VC+s*12.0],WE,1.1,nap(145.0),nap(148.6)));}
// Portaaltjes: deur in de kopse kant; aanbouw aan de zuidkant: een klein venster.
cuts.push(opening([-0.5,VC+14.1],N,1.2,nap(139.2),nap(141.7),{depth:.5}),opening([-0.5,VC-14.1],S,1.2,nap(139.2),nap(141.7),{depth:.5}));
cuts.push(opening([-10.9,-10.17],S,1.0,nap(139.9),nap(141.4)));
// Torens: per zijde twee galmgaten, aan de buitenkanten een smal venster halverwege en een venster boven de voet.
for(const c of [TN,TS])for(const [nx,ny] of DIRS){const t=[-ny,nx],f=[c[0]+nx*TH,c[1]+ny*TH];
  for(const s of [-.6,.6])cuts.push(opening([f[0]+t[0]*s,f[1]+t[1]*s],[nx,ny],.8,nap(159.2),nap(162.6)));
  const outer=nx>0||(ny!==0&&Math.sign(ny)===Math.sign(c[1]-VC));
  if(outer)cuts.push(opening(f,[nx,ny],.7,nap(153.4),nap(156.0)));
  if(outer&&!(c===TS&&ny<0))cuts.push(opening(f,[nx,ny],.8,nap(140.6),nap(143.0)));}   // niet in de sacristie
// Apsis: zeven blinde rondbogen tussen lisenen; absidiolen: drie.
for(let k=-3;k<=3;k++){const a=k*Math.PI/8,n=[Math.cos(a),Math.sin(a)];cuts.push(opening([AC[0]+AR*n[0],AC[1]+AR*n[1]],n,1.3,nap(140.3),nap(148.6),{depth:.3}))}
for(const c of SA)for(const k of [-1,0,1]){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)];cuts.push(opening([c[0]+2.2*n[0],c[1]+2.2*n[1]],n,.9,nap(140.3),nap(143.4),{depth:.3}))}
// Sacristie: drie vensters aan de zuidkant, één aan de oostkant.
for(const u of [15.0,18.0,21.0])cuts.push(opening([u,-18.95],S,1.0,nap(140.4),nap(142.7)));
cuts.push(opening([23.9,-15.8],EA,1.0,nap(140.4),nap(142.7)));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05)).translate([-UC,-VC,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,7 tot 0,9 m buiten de noordelijke zijbeuk, de noordelijke dwarsschipgevel, de westgevel, de apsis, de zuidelijke
// zijbeuk, de toren en de sacristie (AHN-DTM 138,9..139,1 aan de noordkant, 139,2..139,6 elders). Het plein voor de westgevel ligt
// op dezelfde hoogte; de trap naar de straat ligt verder naar het westen en hoort bij het terrein.
const gp=[[-20,11.9],[-8,11.9],[3,16.7],[9,16.7],[-25.8,-5],[-25.8,7.5],[26.1,1.2],[-20,-9.7],[-4,-9.7],[17,-19.7],[24.7,-15.8],[16.6,13.0]]
  .map(([u,v])=>[+(u-UC).toFixed(2),+(v-VC).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Verschijning van de Onbevlekte Maagd Heerlen',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0917100000044636'],description:'Romaniserende kruisbasiliek van C. en J. Franssen (1926) met schip en dwarsschip onder leien zadeldaken van 41°, zijbeuken met lessenaarsdaken, een dakruiter op de kruising, twee vierkante torens met tentdaken naast het koor, een halfronde apsis met blinde bogen, twee absidiolen, portaaltjes en een sacristie; oorsprong op de kruising, X-as langs de nok van het schip naar het koor (oosten).',realWorld:{groundNapM:G,naveRidgeNapM:157.8,naveEaveNapM:+(E+G).toFixed(2),roofSlopeDeg:41.3,aisleRoofNapM:[148.85,146.3],transeptRidgeNapM:157.8,flecheTopNapM:163.8,towerEaveNapM:164.0,towerTopNapM:173.3,towerTopAhnNapM:173.4,apseEaveNapM:150.0,apseTopNapM:154.95,apsidioleEaveNapM:144.5,sacristyRidgeNapM:146.8,lengthM:50.1,widthM:[20.0,29.5],built:'1926 (consecratie 1935), C. en J. Franssen'},sources:['https://nl.wikipedia.org/wiki/Verschijning_van_de_Onbevlekte_Maagd_en_Pius_X-kerk','https://www.kerkgebouwen-in-limburg.nl/kerken/molenberg/verschijning-van-de-onbevlekte-maagd','https://commons.wikimedia.org/wiki/Category:Onze_Lieve_Vrouw_van_Lourdeskerk_(Heerlen)','https://www.openstreetmap.org/way/280800116','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0917100000044636','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
