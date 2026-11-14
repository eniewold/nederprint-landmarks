import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Grote of Sint-Nicolaaskerk Elburg (Zuiderkerkstraat 1), rijksmonument 14896: gotische pseudobasiliek, gesticht in 1396 na
// de verplaatsing van de stad en rond 1450 voltooid, met schip en zijbeuken onder één groot zadeldak, een dwarsschip met
// schilden op de koppen, een hoger koor met driezijdige sluiting en steile schilden, een sacristie (15e eeuw) ten noorden van
// het koor en een laag portaal met een pannendak in de hoek van zuidbeuk en zuidertransept. De westtoren verloor zijn spits in
// 1693 door blikseminslag en heeft sindsdien een plat dak met een borstwering, een lage achtkante opbouw en een traptorentje
// met spitsje aan de oostzijde. Twee BAG-panden: kerk (0230100000002247) en toren (0230100000009247), bouwjaar 1398.
// Stelsel: u langs de nok van het schip (5,8° rechtsom van RD-oost; langsgevels, nokken en torengevels liggen binnen 0,2° op
// die richting), v 90° linksom; u = 0 / v = 0 op RD 185519,0 / 495732,4 (oostzijde van de toren in de as van de nok); z boven
// NAP +2,4 (AHN-DTM rondom 2,3..2,7; 3D BAG-maaiveld 2,4).
const slug='grote-of-sint-nicolaaskerk-elburg',B=-.3,NAP=2.4,O=[185519.0,495732.4],ANG=-5.8*Math.PI/180,axis=[+Math.cos(ANG).toFixed(5),+Math.sin(ANG).toFixed(5)];
const roofed=(poly,planes,z=50)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;
const unit=(a,b)=>{const l=Math.hypot(a,b);return [a/l,b/l]};

// Schip met zijbeuken (BAG): noordgevel v 9,37, zuidgevel v -9,27, westgevels naast de toren op u -0,8; het dak loopt door
// over de viering tot de oostgevel op u 31,8. AHN-DSM: nok NAP +29,65 op v 0, beide dakvlakken helling 1,44 (55,2°; zuid 1,43
// rms 0,08 m, noord 1,41..1,46), dus goot NAP +16,2 op de langsgevels.
const VN=9.37,VS=-9.27,UW=-.8,UX=31.8,RN=nap(29.65),SN=1.44;
const nave=roofed(rect(UW,VS,UX,VN),[[0,-SN,RN],[0,SN,RN]]);
const eaveN=v=>RN-SN*Math.abs(v);
// Oostgevel van het schip boven het lagere koordak: gevel 0,3 m boven het dakvlak met een pinakel tot NAP +31,3 (AHN-DSM
// 31,27 op u 31; foto's zuidoost).
const gable=roofed(rect(UX-.6,-5.6,UX,5.6),[[0,-SN,RN+.3],[0,SN,RN+.3]]);
const pinnacle=union([prism(rect(UX-.95,-.45,UX,.45),RN-1,nap(30.6)),hull([[UX-.95,-.45,nap(30.6)],[UX,-.45,nap(30.6)],[UX,.45,nap(30.6)],[UX-.95,.45,nap(30.6)],[UX-.47,0,nap(31.3)]])]);

// Dwarsschip (BAG): westgevel u 23,05, oostgevel u 31,8, kopgevels v -19,4 en 19,3. AHN-DSM: nok NAP +23,7 op u 27,4 dwars op
// het schip (west 1,67, oost 1,52 per m; gekozen 1,6 = 58°), goot NAP +16,7; schilden op de koppen vanaf v ±15,9 (helling 2,0;
// DSM 23,5 op v -16 en 19,6 op v -18; foto zuidertransept).
const UTW=23.05,UTE=UX,VTS=-19.4,VTN=19.3,UTC=27.42,RT=nap(23.7),ST=1.6,ET=RT-ST*(UTC-UTW),SH=(RT-ET)/3.5;
const transept=roofed(rect(UTW,VTS,UTE,VTN),[[ST,0,RT-ST*UTC],[-ST,0,RT+ST*UTC],[0,SH,ET-SH*VTS],[0,-SH,ET+SH*VTN]]);

// Koor (BAG): wanden op v ±5,5 tot u 45,9, schuine zijden naar (49,65, ±2,2), oostwand op u 49,65. AHN-DSM: nok NAP +28,0 tot
// u 45,0 (26,1 op u 46, 22,7 op u 48), dakvlakken 1,57 (zuid) per m; goot NAP +19,7 (hoger dan schip en dwarsschip; foto's).
const VC=5.5,UC=45.9,UE=49.65,VE=2.2,UR=45.0,RC=nap(28.0),EC=nap(19.7),SC=(RC-EC)/VC;
const choirFoot=[[UX-.1,-VC],[UC,-VC],[UE,-VE],[UE,VE],[UC,VC],[UX-.1,VC]];
const hipPlane=([pu,pv],[qu,qv])=>{const du=qu-pu,dv=qv-pv,l=Math.hypot(du,dv),mu=dv/l,mv=-du/l,k=(RC-EC)/-(mu*(UR-pu)+mv*(0-pv));return [-k*mu,-k*mv,EC+k*(mu*pu+mv*pv)]};
const choir=roofed(choirFoot,[[0,-SC,RC],[0,SC,RC],hipPlane(choirFoot[1],choirFoot[2]),hipPlane(choirFoot[2],choirFoot[3]),hipPlane(choirFoot[3],choirFoot[4])]);
const roofC=(u,v)=>Math.min(RC-SC*Math.abs(v),...[hipPlane(choirFoot[1],choirFoot[2]),hipPlane(choirFoot[2],choirFoot[3]),hipPlane(choirFoot[3],choirFoot[4])].map(([a,b,c])=>a*u+b*v+c));

// Gootlijst: kraag van 45° tot 0,3 m buiten de langsgevels van schip en koor.
const kraag=(a,b,n,z)=>{const pts=[];for(const p of [a,b]){pts.push([p[0],p[1],z-.9],[p[0]-n[0]*.3,p[1]-n[1]*.3,z-.6],[p[0]+n[0]*.3,p[1]+n[1]*.3,z-.3],[p[0]+n[0]*.3,p[1]+n[1]*.3,z-.05],[p[0]-n[0]*.3,p[1]-n[1]*.3,z-.05])}return hull(pts)};
const gutters=[kraag([UW,VN],[UTW,VN],[0,1],eaveN(VN)),kraag([UW,VS],[UTW,VS],[0,-1],eaveN(VS)),kraag([UX,VC],[UC,VC],[0,1],EC),kraag([UX,-VC],[UC,-VC],[0,-1],EC)];

// Sacristie ten noorden van het koor (BAG u 31,9..37,0, v 5,5..9,9): lessenaarsdak tegen de koorwand, goot NAP +10,3 op de
// noordgevel (AHN-DSM 10,1..10,6), helling 1,0 (DSM 11,8..12,0 op v 8..8,5; daarboven leien zonder punten).
const sacristy=roofed(rect(UX-.1,5.3,37.0,9.9),[[0,-1,nap(10.3)+9.9]]);
// Portaal in de hoek van zuidbeuk en zuidertransept (BAG u 17,2..23,05, v -9,3..-15,6; foto's: pannendak): nok NAP +8,6 op
// v -11,8 (AHN-DSM 8,6), zuidvlak 1,0 per m tot goot NAP +4,8, noordvlak 0,8 per m naar de beukmuur, schild aan de westzijde.
const ZP=nap(8.6);
const porch=roofed(rect(17.2,-15.6,UTW+.1,VS+.05),[[0,1,ZP+11.8],[0,-.8,ZP-.8*11.8],[1.2,0,ZP-1.2*19.6]]);

// Toren (BAG u -9,8..0,5, v ±5,47): plat dak, AHN-DSM NAP +39,9 over de hele romp. Kroonlijst op een kraag van 45° op NAP +38,6
// met een borstwering tot +39,9 (foto's: blinde boogjes, hier vlak); hoeklisenen 1,4 m breed en 0,3 m voor de gevel; banden op
// NAP +18,8 en +28,4 tussen de geledingen (foto's, geschat op de torenhoogte). Op het dak een lage achtkante opbouw (ortho;
// DSM-ring NAP +40,6, straal 4,2 m) en een achtkant traptorentje aan de oostzijde tot +43,0 met spitsje tot +44,6 (DSM 44,4).
const TU0=-9.8,TU1=.5,TV=5.47,ZK=nap(38.6),ZT=nap(39.9);
const trect=d=>rect(TU0-d,-TV-d,TU1+d,TV+d);
const tring=(d,z)=>trect(d).map(([u,v])=>[u,v,z]);
const band=z=>hull([...tring(0,z-.35),...tring(.25,z-.1),...tring(.25,z)]);
const lisene=(cu,cv,su,sv)=>{const u=[cu-su*1.1,cu+su*.3],v=[cv-sv*1.1,cv+sv*.3];return prism(rect(Math.min(...u),Math.min(...v),Math.max(...u),Math.max(...v)),B,ZK)};
const tower=union([prism(trect(0),B,ZK),hull([...tring(0,ZK-.3),...tring(.3,ZK)]),prism(trect(.3),ZK,ZT),band(nap(18.8)),band(nap(28.4)),
  lisene(TU0,-TV,-1,-1),lisene(TU0,TV,-1,1),lisene(TU1,-TV,1,-1),lisene(TU1,TV,1,1),
  prism(circle([-4.75,.2],4.2,8,Math.PI/8),ZT-.1,nap(40.5))]);
const TT=[-.75,.3];
const turret=union([prism(circle(TT,1.2,8,Math.PI/8),ZT-.1,nap(43.0)),hull([...circle(TT,1.3,8,Math.PI/8).map(([u,v])=>[u,v,nap(43.0)]),[TT[0],TT[1],nap(44.6)]])]);

// Steunberen: c op de gevel, n uitwendige normaal, w breedte, d diepte, met een lessenaarskap tot ztop.
const buttress=(c,n,w,d,ztop)=>{const t=[-n[1],n[0]],r=w/2,pts=[];for(const s of [-r,r])for(const [dd,z] of [[-.4,B],[d,B],[d,ztop-1.3],[-.4,ztop+.4]])pts.push([c[0]+t[0]*s+n[0]*dd,c[1]+t[1]*s+n[1]*dd,z]);return hull(pts)};
const bs=[];
// Schip (BAG: 1,2 m breed, 1,45 m voor de gevel op u 5,86 / 11,8 / 17,6; de zuidelijke op 17,6 zit in het portaal), kap tot
// NAP +12,5 (AHN-DSM 9,3..11,2 aan de voorkant); schuine hoeksteunberen naast de toren.
for(const u of [5.86,11.8,17.6]){bs.push(buttress([u,VN],[0,1],1.2,1.45,nap(12.5)));if(u<17)bs.push(buttress([u,VS],[0,-1],1.2,1.45,nap(12.5)))}
bs.push(buttress([UW,VN],unit(-1,1),1.2,1.3,nap(12.5)),buttress([UW,VS],unit(-1,-1),1.2,1.3,nap(12.5)));
// Dwarsschip: een steunbeer midden op west- en oostgevel van beide armen (BAG v ±13,95), schuine hoeksteunberen op de koppen
// en in de hoek van zuidarm en koor; kap tot NAP +14,0 (foto's: tot vlak onder de goot).
for(const s of [1,-1]){bs.push(buttress([UTW,s*13.95],[-1,0],1.0,1.4,nap(14)),buttress([UTE,s*13.9],[1,0],1.0,1.3,nap(14)));
  const ve=s>0?VTN:VTS;bs.push(buttress([UTW,ve],unit(-1,s),1.1,1.3,nap(14)),buttress([UTE,ve],unit(1,s),1.1,1.3,nap(14)))}
bs.push(buttress([UTE,VS],unit(1,-1),1.0,1.1,nap(13)));
// Koor (BAG: 1,0 m breed, 1,55 m voor de gevel op u 37,0 en 42,1; schuin op de hoeken van de sluiting), tot vlak onder de goot
// (AHN-DSM 19,2 op v -6,5; foto's).
const nDS=unit(VC-VE,UE-UC),nS=[nDS[0],-nDS[1]];// normaal van de schuine zijden: noord (+v) en zuid (-v)
const bis=(a,b)=>unit(a[0]+b[0],a[1]+b[1]);
for(const u of [37.0,42.1])for(const s of [1,-1])bs.push(buttress([u,s*VC],[0,s],1.0,1.55,nap(19.4)));
bs.push(buttress([UC,VC],bis([0,1],nDS),1.0,1.5,nap(19.4)),buttress([UC,-VC],bis([0,-1],nS),1.0,1.5,nap(19.4)),
  buttress([UE,VE],bis([1,0],nDS),1.0,1.5,nap(19.4)),buttress([UE,-VE],bis([1,0],nS),1.0,1.5,nap(19.4)));
bs.push(buttress([37.0,9.9],unit(1,1),.9,1.0,nap(9.6)));

// Dakkapelletjes (ortho en foto's: ca. 1 m breed): twee per zijde op het schip (u 3,5 en 14,5), één op de zuidzijde van het
// koor, één in het oostschild van het koor, één op het oostvlak en één in het kopschild van de zuidarm.
const dormer=(f,n,w,z0,z1,z2,back=1.6)=>{const t=[-n[1],n[0]],pts=[];for(const s of [-w/2,w/2]){for(const z of [z0,z1])pts.push([f[0]+t[0]*s,f[1]+t[1]*s,z]);
  pts.push([f[0]+t[0]*s-n[0]*back,f[1]+t[1]*s-n[1]*back,z0],[f[0]+t[0]*s-n[0]*back,f[1]+t[1]*s-n[1]*back,z2])}
  pts.push([f[0],f[1],z2],[f[0]-n[0]*back,f[1]-n[1]*back,z2]);return hull(pts)};
const dm=(f,n,z)=>dormer(f,n,1.0,z-.3,z+1.0,z+1.5);
const dormers=[];
for(const u of [3.5,14.5])for(const s of [1,-1])dormers.push(dm([u,s*6.5],[0,s],eaveN(6.5)));
dormers.push(dm([39.2,-4.0],[0,-1],roofC(39.2,-4.0)),dm([47.6,0],[1,0],roofC(47.6,0)),dm([30.3,-12],[1,0],RT-ST*(30.3-UTC)),dm([UTC,-18.2],[0,-1],ET+SH*(-18.2-VTS)));

let solid=union([nave,gable,pinnacle,transept,choir,...gutters,sacristy,porch,tower,turret,...bs,...dormers]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1, spitse top (≥ 50°) zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[];
const W_=[-1,0],N_=[0,1],S_=[0,-1],E_=[1,0];
// Schip: één hoog spitsboogvenster per travee (foto's noord en zuid: 2,4 m breed, NAP +5,6..14,2); in de vierde zuidtravee
// boven het portaal korter.
for(const u of [2.9,8.85,14.7,20.6]){cuts.push(niche([u,VN],N_,2.4,nap(5.6),nap(14.2)));cuts.push(u<17?niche([u,VS],S_,2.4,nap(5.6),nap(14.2)):niche([u,VS],S_,2.0,nap(9.6),nap(14.2)))}
// Dwarsschip: twee vensters in de west- en oostgevel van elke arm, één groot venster in elke kopgevel (foto zuidertransept).
for(const s of [1,-1])for(const v of [11.6,16.7]){const z0=s<0&&v<14?nap(9.6):nap(5.0);cuts.push(niche([UTW,s*v],W_,2.2,z0,nap(14.5)),niche([UTE,s*v],E_,2.2,nap(5.0),nap(14.5)))}
cuts.push(niche([UTC,VTN],N_,3.0,nap(4.5),nap(14.8)),niche([UTC,VTS],S_,3.0,nap(4.5),nap(14.8)));
// Koor: hoge vensters per travee en in de drie zijden van de sluiting (foto's zuidoost: 2,6 m breed, NAP +6,6..18,0); de
// westelijke noordtravee zit achter de sacristie.
for(const u of [34.4,39.6,44.0])for(const s of [1,-1])if(!(s>0&&u<37))cuts.push(niche([u,s*VC],[0,s],2.4,nap(6.6),nap(18.0)));
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
cuts.push(niche(mid([UC,VC],[UE,VE]),nDS,2.4,nap(6.6),nap(18.0)),niche(mid([UC,-VC],[UE,-VE]),nS,2.4,nap(6.6),nap(18.0)),niche([UE,0],E_,2.4,nap(6.6),nap(18.0)));
// Toren: westportaal (foto's: rondboogdeur 3 m breed) met een venster erboven; middengeleding en bovengeleding drie hoge
// spitsboognissen per zijde tussen de lisenen (foto's: de middelste van boven met galmgaten); oostzijde alleen boven het
// schipdak.
cuts.push(niche([TU0,0],W_,3.0,B,nap(6.4),.45),niche([TU0,0],W_,2.6,nap(8.0),nap(13.5)));
for(const [n,c,h] of [[W_,[TU0,0],TV],[E_,[TU1,0],TV],[N_,[(TU0+TU1)/2,TV],(TU1-TU0)/2],[S_,[(TU0+TU1)/2,-TV],(TU1-TU0)/2]]){const t=[-n[1],n[0]],step=(2*h-2.2)/3;
  for(const k of [-1,0,1]){const p=[c[0]+t[0]*k*step,c[1]+t[1]*k*step];if(n!==E_)cuts.push(niche(p,n,step-1.0,nap(19.5),nap(27.6),.35));cuts.push(niche(p,n,step-1.0,n===E_?nap(30.2):nap(29.1),nap(37.6),.4))}}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels rondom (west voor de toren, langs beide langsgevels tussen de steunberen, voor de
// koppen van het dwarsschip en oost voor het koor). AHN-DTM: 2,3..2,7.
const gp=[[-10.6,2.5],[-10.6,-2.5],[2.9,10.2],[14.7,10.2],[2.9,-10.1],[8.85,-10.1],[UTC,20.1],[UTC,-20.2],[39.6,6.3],[39.6,-6.3],[50.6,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Grote of Sint-Nicolaaskerk Elburg',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0230100000002247','NL.IMBAG.Pand.0230100000009247'],description:'Gotische pseudobasiliek met schip en zijbeuken onder één zadeldak, dwarsschip met schilden op de koppen, hoger koor met driezijdige sluiting en steile schilden, steunberen, spitsboogvensters, dakkapelletjes, sacristie met lessenaarsdak en laag zuidportaal, en een westtoren zonder spits met lisenen, nissen, borstwering, achtkante dakopbouw en traptorentje; oorsprong op de as bij de oostzijde van de toren, X-as oost langs de nok (5,8° rechtsom van RD-oost).',realWorld:{groundNapM:NAP,naveRidgeNapM:29.65,naveEaveNapM:+(eaveN(VN)+NAP).toFixed(2),transeptRidgeNapM:23.7,transeptEaveNapM:+(ET+NAP).toFixed(2),choirRidgeNapM:28.0,choirEaveNapM:19.7,towerRoofNapM:39.9,turretTopNapM:44.6,lengthM:59.5,transeptLengthM:38.7,naveWidthM:18.6,towerPlanM:[10.3,10.95],rijksmonument:14896},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/14896','https://nl.wikipedia.org/wiki/Grote_of_Sint-Nicolaaskerk_(Elburg)','https://www.wikidata.org/wiki/Q3539804','https://commons.wikimedia.org/wiki/Category:Grote_or_Sint-Nicolaaskerk,_Elburg','https://commons.wikimedia.org/wiki/File:Elburg_Grote_of_Sint-Nicolaaskerk.jpg','https://commons.wikimedia.org/wiki/File:Elburg_-_Zuiderwal_-_View_on_Grote_of_Sint-Nicolaaskerk.jpg','https://commons.wikimedia.org/wiki/File:Elburg_-_Oostwal_-_View_WSW_on_Grote_of_St.Nicolaaskerk.jpg','https://commons.wikimedia.org/wiki/File:14896-Grote_of_Sint-Nicolaaskerk_met_stadsmuur_en_begraafplaats.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_van_de_zuid-zijde_-_Elburg_-_20068725_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_van_de_noord-zijde_-_Elburg_-_20068724_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zuid-transept_-_Elburg_-_20068731_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zuid-west_gevel_-_Elburg_-_20068752_-_RCE.jpg','https://www.openstreetmap.org/way/1209687749','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0230100000002247','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0230100000009247','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
