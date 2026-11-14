import {union,hull,prism,rect,writeLandmark,scale,downFaces,Manifold} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Oude Helenakerk Aalten (Landstraat 22), rijksmonument 6847: laatgotische pseudobasiliek van tufsteen nabij de heuveltop, met
// een laatromaanse westtoren (ca. 1200), een hoog koor met de oostelijke drie schiptraveeën (midden 15e eeuw) en de westelijke
// drie traveeën (ca. 1475-1500). Middenschip en zijbeuken liggen onder grote, in elkaar overlopende dakvlakken: boven de
// westelijke traveeën één dakvlak per zijde met een flauwere knik naar de zijbeuk, boven de oostelijke traveeën en het koor een
// hoger en steiler dak dat met een topgevel boven het westelijke dak uitsteekt; het koor heeft een driezijdige sluiting met
// steile schilden. Zijbeuken met steunberen met lessenaarskappen en spitsboogvensters, steunberen om het koor. Toren in drie
// geledingen met lisenen en blinde nissen, een achtkante leien spits met hoekschilden op de rechthoekige torenromp, drie
// wijzerplaatkapellen en een klokkenkapelletje aan de oostzijde. Eén BAG-pand (bouwjaar 1200).
// Stelsel: u langs de nokken (7,5° linksom van RD-oost; de nokken liggen in dat stelsel binnen 0,4 m op één lijn), v 90° linksom;
// u = 0 / v = 0 op RD 237115,03 / 438259,75 (oostzijde van de toren in de as van de nok); z boven NAP +29,6 (AHN-DTM aan de voet
// van de toren 29,4..29,6; noordzijde 30,6, zuid- en oostzijde 30,0; 3D BAG-maaiveld 29,46).
const slug='oude-helenakerk-aalten',B=-.3,NAP=29.6,O=[237115.03,438259.75],ANG=7.5*Math.PI/180,axis=[+Math.cos(ANG).toFixed(5),+Math.sin(ANG).toFixed(5)];
const roofed=(poly,planes,z=50)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;

// Schip en zijbeuken (BAG): noordgevel op v 10,25, zuidgevel op v -9,95 tot de ruitvormige steunbeer op u 15 en daarna -10,55
// (het oostelijke deel is 0,6 m breder), westgevels naast de toren op u 0,6, oostgevels van de zijbeuken op u 26,9.
// Daken (AHN-DSM, vlakken gefit op de noordzijde; de zuidzijde heeft gaten in het leien dak):
// - west (u < 15): nok NAP +51,2, helling 1,30 (52,4°) tot v ±7,5, daar de knik naar het zijbeukvlak;
// - zijbeukvlak over de hele lengte: helling 1,08 (47,2°), NAP +49,55 op de as, dus goot NAP +38,5 op de noordgevel;
// - oost (u > 15, ook het koor): nok NAP +52,7, helling 1,62 (58,3°; DSM 1,60..1,69), snijdt het zijbeukvlak op v ±5,8.
const VN=10.25,VSW=-9.95,VSE=-10.55,U0=.6,UM=15,UA=26.9,TV=3.78;
const RW=nap(51.2),SW=1.3,RA=nap(49.55),SA=1.08,RE=nap(52.7),SE=1.62;
const body=[[U0,VSW],[UM,VSW],[UM,VSE],[UA,VSE],[UA,VN],[U0,VN],[U0,TV],[-.5,TV],[-.5,-TV],[U0,-TV]];
const westRoof=roofed([[U0,VSW],[UM,VSW],[UM,VN],[U0,VN],[U0,TV],[-.5,TV],[-.5,-TV],[U0,-TV]],[[0,-SW,RW],[0,SW,RW]]);
const aisleRoof=roofed(body,[[0,-SA,RA],[0,SA,RA]]);
const eastRoof=roofed(rect(UM,VSE,UA+.1,VN),[[0,-SE,RE],[0,SE,RE]]);
// Koor (BAG): wanden op v ±5,3 tot u 30,45, schuine zijden naar (34,05, ±1,85), oostwand op u 34,05; goot NAP +44,1 (dakvlak van
// het oostdak op de koorwand); de drie schilden lopen van hun gootlijn naar het nokeinde op u 30,75 (AHN-DSM: nok vlak tot u 30,5,
// helling van het oostschild 2,6 per m).
const VC=5.3,UC=30.45,UE=34.05,VE=1.85,UR=30.75,EC=RE-SE*VC;
const choirFoot=[[UA-.1,-VC],[UC,-VC],[UE,-VE],[UE,VE],[UC,VC],[UA-.1,VC]];
const hipPlane=([pu,pv],[qu,qv])=>{const du=qu-pu,dv=qv-pv,l=Math.hypot(du,dv),mu=dv/l,mv=-du/l,k=(RE-EC)/-(mu*(UR-pu)+mv*(0-pv));return [-k*mu,-k*mv,EC+k*(mu*pu+mv*pv)]};
const choir=roofed(choirFoot,[[0,-SE,RE],[0,SE,RE],hipPlane(choirFoot[1],choirFoot[2]),hipPlane(choirFoot[2],choirFoot[3]),hipPlane(choirFoot[3],choirFoot[4])]);
// Gootlijst: kraag van 45° tot 0,3 m buiten de langsgevels en de koorwanden.
const kraag=(a,b,n,z)=>{const pts=[];for(const p of [a,b]){pts.push([p[0],p[1],z-.9],[p[0]-n[0]*.3,p[1]-n[1]*.3,z-.6],[p[0]+n[0]*.3,p[1]+n[1]*.3,z-.3],[p[0]+n[0]*.3,p[1]+n[1]*.3,z-.05],[p[0]-n[0]*.3,p[1]-n[1]*.3,z-.05])}return hull(pts)};
const eaveA=v=>RA-SA*Math.abs(v);
const gutters=[kraag([U0,VN],[UA,VN],[0,1],eaveA(VN)),kraag([U0,VSW],[UM+.3,VSW],[0,-1],eaveA(VSW)),kraag([UM-.3,VSE],[UA,VSE],[0,-1],eaveA(VSE)),
  kraag([UA,VC],[UC,VC],[0,1],EC),kraag([UA,-VC],[UC,-VC],[0,-1],EC)];

// Toren (BAG u -5,65..0,6, v -3,78..3,78; AHN-DSM: spits met top in het midden): drie geledingen, versprongen op 45°-lijsten.
// Lijsten op NAP +38,8 en +44,0 (foto's, schaal op de torenhoogte), goot van de spits NAP +48,0 (AHN-DSM 47,9..48,8 op de hoeken),
// 0,3 m overstek op een kraag.
const TC=[-2.525,0],T1=[3.125,TV],T2=[2.925,TV-.2],T3=[2.775,TV-.35],TO=[3.075,TV-.05];
const Z1=nap(38.8),Z2=nap(44.0),ZE=nap(48.0),ZT=nap(65.5);
const trect=([a,b])=>rect(TC[0]-a,TC[1]-b,TC[0]+a,TC[1]+b);
const ring=(h,z)=>trect(h).map(([u,v])=>[u,v,z]);
const tower=union([prism(trect(T1),B,Z1),hull([...ring(T1,Z1-.01),...ring(T2,Z1+.2)]),prism(trect(T2),Z1,Z2),hull([...ring(T2,Z2-.01),...ring(T3,Z2+.15)]),
  prism(trect(T3),Z2,ZE),hull([...ring(T3,ZE-.31),...ring(TO,ZE-.01)])]);
// Spits: achtkante naald van de goot tot NAP +65,5 (AHN-DSM 64,4 in de hoogste cel van 0,5 m bij een helling van 5..6 m per m;
// kruis en windvaan weggelaten). De vlakken op de zijden zijn die van een piramide op de rechthoekige goot; de diagonale vlakken
// snijden de hoeken af (AHN-DSM: 49,3 op 0,9 m binnen de hoek tegen 52,6 voor een piramide), met hoekschilden van 51° tussen
// de rechthoekige goot en de achtkant op 2 m boven de goot (foto's: driehoekige dakvlakjes op de torenhoeken).
const pyramid=hull([...ring(TO,ZE),[TC[0],TC[1],ZT]]);
let needle=pyramid;
{const H=ZT-ZE,DE=3.85;for(const [su,sv] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const l=Math.hypot(TO[0],TO[1]),nx=su*TO[0]/l,ny=sv*TO[1]/l,k=DE/H,C=DE*ZT/H+nx*TC[0]+ny*TC[1],L=Math.hypot(nx,ny,k);
  needle=needle.trimByPlane([-nx/L,-ny/L,-k/L],-C/L)}}
const broach=Manifold.hull([needle.trimByPlane([0,0,-1],-(ZE+2)),prism(trect(TO),ZE-.01,ZE)]);
// Wijzerplaatkapellen op de west-, noord- en zuidzijde van de spits (foto's: 1,8 m breed, topgevel ca. 3 m boven de goot); de
// oostkant ligt achter het schipdak. Klokkenkapelletje op de oostzijde van de naald (AHN-DSM 57,3..57,6 op u -1..-0,5 en 54 op
// u 0..0,5; foto's RCE 1970): 1,2 m breed, voorgevel NAP +53,6..56,0, nok +57,2, onderzijde schuin onder 45° naar de naald.
const dormer=(f,n,w,z0,z1,z2,back=2.6,drop=0)=>{const t=[-n[1],n[0]],pts=[];for(const s of [-w/2,w/2]){for(const z of [z0,z1])pts.push([f[0]+t[0]*s,f[1]+t[1]*s,z]);
  pts.push([f[0]+t[0]*s-n[0]*back,f[1]+t[1]*s-n[1]*back,z0-drop],[f[0]+t[0]*s-n[0]*back,f[1]+t[1]*s-n[1]*back,z2])}
  pts.push([f[0],f[1],z2],[f[0]-n[0]*back,f[1]-n[1]*back,z2]);return hull(pts)};
const clocks=[dormer([TC[0]-TO[0],0],[-1,0],1.8,ZE-.05,ZE+1.9,ZE+2.9,2.5),dormer([TC[0],TO[1]],[0,1],1.8,ZE-.05,ZE+1.9,ZE+2.9,2.5),dormer([TC[0],-TO[1]],[0,-1],1.8,ZE-.05,ZE+1.9,ZE+2.9,2.5)];
const bell=dormer([0,0],[1,0],1.2,nap(53.6),nap(56.0),nap(57.2),2.2,2.2);
// Kleine aanbouwtjes aan de oosthoeken van de toren (BAG u -0,43..0,6, v ±3,78..±4,77; foto zuidwest: lessenaarsdakje op ca.
// 7 m): blokjes tot NAP +36,2 met een kap van 45° naar buiten.
const nook=s=>{const v0=s*TV,v1=s*4.8,pts=[];for(const u of [-.45,.7]){pts.push([u,v0,B],[u,v1,B],[u,v1,nap(35.2)],[u,v0-s*.5,nap(36.7)])}return hull(pts)};

// Steunberen van de zijbeuken (BAG: 0,9 m breed, 1,25 m voor de gevel; op u 5,83 / 9,95 / 19,5 / 23,15, ruitvormig op u 15,
// schuin op de hoeken u 0 en 26,9): tot de goot, met een lessenaarskap van 46° (AHN-DSM 36,6..38,4 op de voorkant; foto's).
const buttress=(c,n,w=.9,d=1.25,ztop)=>{const t=[-n[1],n[0]],r=w/2,pts=[];for(const s of [-r,r])for(const [dd,z] of [[-.4,B],[d,B],[d,ztop-1.3],[-.4,ztop+.4]])pts.push([c[0]+t[0]*s+n[0]*dd,c[1]+t[1]*s+n[1]*dd,z]);return hull(pts)};
const unit=(a,b)=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const bs=[];
for(const u of [5.83,9.95,19.5,23.15]){bs.push(buttress([u,VN],[0,1],.9,1.25,eaveA(VN)));const vs=u<UM?VSW:VSE;bs.push(buttress([u,vs],[0,-1],.9,1.25,eaveA(vs)))}
// Ruitvormige steunbeer op de grens van het oude en het nieuwe deel (BAG: 2,15 m langs de gevel, 1,1 m diep).
const diamond=(v,s,ztop)=>{const pts=[];for(const u of [UM-1.08,UM+1.08])pts.push([u,v-s*.4,B],[u,v-s*.4,ztop+.4]);pts.push([UM,v+s*1.1,B],[UM,v+s*1.1,ztop-1.3]);return hull(pts)};
bs.push(diamond(VN,1,eaveA(VN)),diamond(VSW,-1,eaveA(VSW)));
bs.push(buttress([U0,VN],unit(-1,1),.9,1.1,eaveA(VN)),buttress([U0,VSW],unit(-1,-1),.9,1.1,eaveA(VSW)),buttress([UA,VN],unit(1,1),.9,1.1,eaveA(VN)),buttress([UA,VSE],unit(1,-1),.9,1.1,eaveA(VSE)));
// Steunberen om het koor (BAG: 0,9 m breed, 1,5 m voor de hoeken), tot 1,5 m onder de goot (foto RCE zuidoost).
const nS=[0,-1],nE=[1,0],bis=(a,b)=>unit(a[0]+b[0],a[1]+b[1]);
const dS=unit(UE-UC,VC-VE),nDS=[dS[1],-dS[0]],nDN=[nDS[0],-nDS[1]];
bs.push(buttress([UC,-VC],bis(nS,nDS),.9,1.5,EC-.6),buttress([UC,VC],bis([0,1],nDN),.9,1.5,EC-.6),buttress([UE,-VE],bis(nE,nDS),.9,1.5,EC-.6),buttress([UE,VE],bis(nE,nDN),.9,1.5,EC-.6));

// Ventilatiekapelletjes (AHN-DSM: verhogingen van 1,1..1,5 m op v ±5,2..5,7 bij u 9 en 21; foto's noord en zuid): 1,0 m breed,
// voorgevel 1,0 m boven het dakvlak, zadeldakje van 45°.
const roofAt=(u,v)=>Math.max(u<UM?RW-SW*Math.abs(v):RE-SE*Math.abs(v),RA-SA*Math.abs(v));
const dormers=[];
for(const u of [9,21])for(const s of [1,-1]){const vf=s*5.6,z0=roofAt(u,vf);dormers.push(dormer([u,vf],[0,s],1.0,z0-.3,z0+1.0,z0+1.5,1.6,0))}

let solid=union([westRoof,aisleRoof,eastRoof,choir,...gutters,tower,needle,broach,...clocks,bell,nook(1),nook(-1),...bs,...dormers]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1, spitse top (≥ 50°) zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[];
// Zijbeuken: een spitsboogvenster per travee (foto's: maaswerkvensters, 1,5 m breed, 2,4..6,9 m boven NAP +29,6); zuiderportaal
// in de derde travee van het westen (RCE-foto's Zuiderportaal): spitsboog van 2,0 m tot 4,2 m.
for(const u of [3.0,7.9,17.3,21.3,25.0]){cuts.push(niche([u,VN],[0,1],1.5,2.4,6.9),niche([u,u<UM?VSW:VSE],[0,-1],1.5,2.4,6.9))}
cuts.push(niche([12.5,VN],[0,1],1.5,2.4,6.9),niche([12.5,VSW],[0,-1],2.0,0,4.2,.4));
// Koor: hoge spitsboogvensters in de rechte wanden, de schuine zijden en de oostwand (foto RCE zuidoost), 1,8 m breed, 3,8..12,3 m.
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
cuts.push(niche([28.7,VC],[0,1],1.7,3.8,12.0),niche([28.7,-VC],[0,-1],1.7,3.8,12.0),niche(mid([UC,-VC],[UE,-VE]),nDS,1.8,3.8,12.3),niche(mid([UC,VC],[UE,VE]),nDN,1.8,3.8,12.3),niche([UE,0],nE,1.8,3.8,12.3));
// Oostgevels van de zijbeuken: een klein spitsboogvenster (foto RCE zuidoost).
cuts.push(niche([UA,-7.9],nE,1.0,4.5,7.0,.3),niche([UA,7.8],nE,1.0,4.5,7.0,.3));
// Toren: westdeur met boog (foto's: 1,6 m breed, 3,2 m) en een venstertje erboven; middengeleding drie blinde nissen per zijde
// tussen lisenen, bovengeleding drie nissen waarvan de middelste de dubbele galmopening (foto's); de oostzijde gaat achter het
// schipdak en de spits schuil.
const W_=[-1,0],N_=[0,1],S_=[0,-1],E_=[1,0];
cuts.push(niche([TC[0]-T1[0],0],W_,1.6,0,3.4,.4),niche([TC[0]-T1[0],0],W_,.9,5.0,7.2,.3));
for(const [n,c,h] of [[W_,[TC[0]-T2[0],0],T2[1]],[N_,[TC[0],T2[1]],T2[0]],[S_,[TC[0],-T2[1]],T2[0]]]){const t=[-n[1],n[0]],step=2*h/3;
  for(const k of [-1,0,1])cuts.push(niche([c[0]+t[0]*k*step,c[1]+t[1]*k*step],n,step-.7,Z1+.8,Z2-.7,.3))}
for(const [n,c,h] of [[W_,[TC[0]-T3[0],0],T3[1]],[N_,[TC[0],T3[1]],T3[0]],[S_,[TC[0],-T3[1]],T3[0]]]){const t=[-n[1],n[0]],step=2*h/3;
  for(const k of [-1,0,1])cuts.push(niche([c[0]+t[0]*k*step,c[1]+t[1]*k*step],n,step-.7,Z2+.7,ZE-.8,k===0?.4:.3))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels rondom (west voor de toren, langs beide zijbeuken tussen de steunberen, oost voor
// het koor). AHN-DTM: west 29,5..29,7, zuid 30,0..30,2, noord 30,6..30,8, oost 30,0..30,2.
const gp=[[-6.5,2.0],[-6.5,-2.0],[3,-10.9],[8,-10.9],[17.3,-11.5],[25,-11.5],[3,11.2],[8,11.2],[17.3,11.2],[25,11.2],[35,0],[32.7,-4.9],[32.7,4.9]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Oude Helenakerk Aalten',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0197100000022978'],description:'Laatgotische pseudobasiliek met in elkaar overlopende daken van schip en zijbeuken, hoger oostdak met topgevel boven het westdak, koor met driezijdige sluiting en steile schilden, steunberen en spitsboogvensters, zuiderportaal, ventilatiekapelletjes, en een laatromaanse toren in drie geledingen met blinde nissen, achtkante leien spits met hoekschilden, wijzerplaatkapellen en klokkenkapelletje; oorsprong op de as bij de oostzijde van de toren, X-as oost langs de nok (7,5° linksom van RD-oost).',realWorld:{groundNapM:NAP,westRidgeNapM:51.2,eastRidgeNapM:52.7,aisleEaveNorthNapM:+(eaveA(VN)+NAP).toFixed(2),choirEaveNapM:+(EC+NAP).toFixed(2),towerLedgesNapM:[38.8,44.0],towerEaveNapM:48.0,spireTopNapM:65.5,lengthM:39.7,widthM:20.8,towerPlanM:[6.25,7.56],rijksmonument:6847},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/6847','https://nl.wikipedia.org/wiki/Oude_Helenakerk','https://reliwiki.nl/index.php/Aalten,_Landstraat_22_-_Oude_Helenakerk','https://commons.wikimedia.org/wiki/Category:Oude_Helenakerk_(Aalten)','https://commons.wikimedia.org/wiki/File:Exterieur_-_Aalten_-_20003555_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_-_Aalten_-_20003556_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_-_Aalten_-_20003557_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Aalten_Helena_06861.jpg','https://commons.wikimedia.org/wiki/File:Aalten_(Gld,_NL)_former_R.K.Helena_church,_now_dutch_reformed.JPG','https://www.openstreetmap.org/way/44124949','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0197100000022978','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
