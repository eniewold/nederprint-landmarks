import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Grote of Andreaskerk Hattem (Markt), rijksmonument 20973: gotische basiliek met een romaanse westtoren (ca. 1225) tussen
// twee huizen aan de Markt, een middenschip met lichtbeuk (ca. 1420-1425) en lagere zijbeuken met lessenaarsdaken, een koor
// met driezijdige sluiting (1504), de Annakapel tegen de noordzijde van het koor en de Mariakapel (ca. 1440) met een
// traptorentje tegen de zuidzijde. Eén BAG-pand (0244100000006401, bouwjaar 1200) voor kerk en toren.
// Stelsel: u langs de nok van het schip (4,5° rechtsom van RD-oost; langsgevels van schip, zijbeuken en kapellen liggen binnen
// 0,3° op die richting), v 90° linksom; u = 0 / v = 0 op RD 201392,7 / 498734,0 (oostzijde van de toren, vrijwel op de as);
// z boven NAP +5,2 (AHN-DTM rondom 5,0..5,4; 3D BAG-maaiveld 4,9).
const slug='grote-of-andreaskerk-hattem',B=-.3,NAP=5.2,O=[201392.7,498734.0],ANG=-4.5*Math.PI/180,axis=[+Math.cos(ANG).toFixed(5),+Math.sin(ANG).toFixed(5)];
const roofed=(poly,planes,z=50)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;
const unit=(a,b)=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];

// Middenschip (BAG en AHN-DSM): lichtbeukwanden op v 4,75 en -4,95 van de toren (u 0) tot u 28,5; nok NAP +28,35 op v -0,1,
// goot NAP +20,85 (DSM: vlakke goot 20,8 op beide zijden), helling 1,55 (57°; DSM-vlakken 1,58..1,65).
const VNN=4.75,VNS=-4.95,UNE=28.5,RVN=-.1,RN=nap(28.35),EN=nap(20.85),SN=(RN-EN)/(VNN-RVN);
const nave=roofed(rect(0,VNS,UNE+.1,VNN),[[0,-SN,RN+SN*RVN],[0,SN,RN-SN*RVN]]);
// Koor (BAG): wanden op v 3,9 en -5,65 (as 0,85 m zuidelijker dan het schip), driezijdige sluiting met oostwand op u 49,25 en
// schuine zijden onder 45°. AHN-DSM: nok NAP +28,4 op v -0,85 tot u 46,2, goot NAP +20,85, helling 1,58; de sluiting heeft
// steile schilden (DSM 2,3..2,6 per m).
const VCN=3.9,VCS=-5.65,VC=(VCN+VCS)/2,HC=(VCN-VCS)/2,UC=46.45,UE=49.25,UR=46.2,RC=nap(28.4),EC=nap(20.85),SC=(RC-EC)/HC;
const choirFoot=[[UNE,VCS],[UC,VCS],[UE,VC-1.875],[UE,VC+1.875],[UC,VCN],[UNE,VCN]];
const hipPlane=([pu,pv],[qu,qv],apex=[UR,VC],z0=EC,z1=RC)=>{const du=qu-pu,dv=qv-pv,l=Math.hypot(du,dv),mu=dv/l,mv=-du/l,k=(z1-z0)/-(mu*(apex[0]-pu)+mv*(apex[1]-pv));return [-k*mu,-k*mv,z0+k*(mu*pu+mv*pv)]};
const choirHips=[hipPlane(choirFoot[1],choirFoot[2]),hipPlane(choirFoot[2],choirFoot[3]),hipPlane(choirFoot[3],choirFoot[4])];
const choir=roofed(choirFoot,[[0,-SC,RC+SC*VC],[0,SC,RC-SC*VC],...choirHips]);
const roofC=(u,v)=>Math.min(RC-SC*Math.abs(v-VC),...choirHips.map(([a,b,c])=>a*u+b*v+c));
const roofN=(u,v)=>RN-SN*Math.abs(v-RVN);

// Zijbeuken met lessenaarsdaken tegen de lichtbeuk (AHN-DSM). Noord: buitenmuur v 8,9 van u -0,2 tot de Annakapel (u 26,3),
// dak z = NAP 20,88 - 0,88 v (16,7 tegen de lichtbeuk, goot 13,05). Zuid: buitenmuur v -9,35 van u 0,2 tot de Mariakapel
// (u 26,85), dak z = NAP 21,2 + 0,9 v (goot 12,8).
const VAN=8.9,VAS=-9.35,aisleN=v=>nap(20.88)-.88*v,aisleS=v=>nap(21.2)+.9*v;
const northAisle=roofed(rect(-.2,VNN-.6,26.6,VAN),[[0,-.88,nap(20.88)]]);
const southAisle=roofed(rect(.2,VAS,26.95,VNS+.6),[[0,.9,nap(21.2)]]);

// Annakapel (ca. 1504) tegen de noordzijde van het koor (BAG u 26,3..38,95, buitenmuur v 10,6): zadeldak langs u met topgevels
// op beide koppen (luchtfoto, foto noordwest); nok NAP +20,7 op v 7,4, noordvlak 1,2 per m (goot 16,9), zuidvlak 1,55 per m
// tot de kilgoot tegen lichtbeuk en koor (AHN-DSM 17,0..17,7). Pinakel op de westgevel (DSM 21,7).
const UAW=26.3,UAE=38.95,VAA=10.6,VRA=7.4,RA=nap(20.7);
const anna=roofed(rect(UAW,VCN-.1,UAE,VAA),[[0,-1.2,RA+1.2*VRA],[0,1.55,RA-1.55*VRA]]);
const roofA=v=>RA-(v>VRA?1.2:1.55)*Math.abs(v-VRA);
// Mariakapel (ca. 1440) tegen de zuidzijde van het koor (BAG u 26,85..43,3, buitenmuur v -13,1, afgeschuinde zuidoosthoek):
// zadeldak langs u, topgevel met pinakel op het westen (foto zuid), schilden op de oostzijde en de schuine hoek (DSM: nok
// NAP +23,7 op v -9,2 tot u 40,6; zuidvlak 1,66, noordvlak 1,7 per m; goot NAP +17,2).
const UMW=26.85,UME=43.3,VMS=-13.1,VRM=-9.2,RM=nap(23.7),EM=nap(17.2),UMR=40.6;
const mariaFoot=[[UMW,VMS],[40.2,VMS],[UME,-10.1],[UME,VCS+.85],[UMW,VCS+.85]];
const mariaHips=[hipPlane(mariaFoot[1],mariaFoot[2],[UMR,VRM],EM,RM),hipPlane(mariaFoot[2],mariaFoot[3],[UMR,VRM],EM,RM)];
const maria=roofed(mariaFoot,[[0,1.66,RM-1.66*VRM],[0,-1.7,RM+1.7*VRM],...mariaHips]);
const roofM=(u,v)=>Math.min(RM-(v<VRM?1.66:1.7)*Math.abs(v-VRM),...mariaHips.map(([a,b,c])=>a*u+b*v+c));
// Traptorentje in de hoek van Mariakapel en koor (BAG-uitbouw op u 43,3..43,6; luchtfoto en DSM-piek NAP +26,9): achtkant tot
// NAP +22,3 met een achtzijdig spitsje tot +27,3.
const TT=[42.5,-6.3];
const turret=union([prism(circle(TT,1.25,8,Math.PI/8),B,nap(22.3)),hull([...circle(TT,1.35,8,Math.PI/8).map(([u,v])=>[u,v,nap(22.3)]),[TT[0],TT[1],nap(27.3)]])]);
const pinnacle=(u0,u1,v,z0,z1,z2)=>union([prism(rect(u0,v-.45,u1,v+.45),z0,z1),hull([[u0,v-.45,z1],[u1,v-.45,z1],[u1,v+.45,z1],[u0,v+.45,z1],[(u0+u1)/2,v,z2]])]);
const pinnacles=[pinnacle(UAW-.1,UAW+.8,VRA,RA-1,RA+.6,RA+1.4),pinnacle(UMW-.1,UMW+.8,VRM,RM-1,RM+.7,RM+1.5)];

// Gootlijsten: kraag van 45° tot 0,3 m buiten de goten van lichtbeuk, koor, zijbeuken en kapellen.
const kraag=(a,b,n,z)=>{const pts=[];for(const p of [a,b]){pts.push([p[0],p[1],z-.9],[p[0]-n[0]*.3,p[1]-n[1]*.3,z-.6],[p[0]+n[0]*.3,p[1]+n[1]*.3,z-.3],[p[0]+n[0]*.3,p[1]+n[1]*.3,z-.05],[p[0]-n[0]*.3,p[1]-n[1]*.3,z-.05])}return hull(pts)};
const gutters=[kraag([0,VNN],[UAW,VNN],[0,1],EN),kraag([0,VNS],[UMW,VNS],[0,-1],EN),kraag([UAE,VCN],[UC,VCN],[0,1],EC),kraag([UME,VCS],[UC,VCS],[0,-1],EC),
  kraag([-.2,VAN],[UAW,VAN],[0,1],aisleN(VAN)),kraag([.2,VAS],[UMW,VAS],[0,-1],aisleS(VAS)),kraag([UAW,VAA],[UAE,VAA],[0,1],roofA(VAA)),kraag([UMW,VMS],[40.2,VMS],[0,-1],EM)];

// Toren (BAG u -5,5..0,13, v -2,9..2,77; romaans, tufsteen met bakstenen bovenbouw): romp tot NAP +29,0, drie rondboogfriezen
// tussen de geledingen (foto's west, geschat op NAP +16,8, +20,7 en +25,0). Dak (luchtfoto: vierzijdig, foto's: klokvormig
// uitgezwenkt, leien): goot 0,3 m buiten de romp op NAP +29,0, knik op +30,3 (halve breedte 2,45), hals op +33,0 (halve
// breedte 1,75; AHN-DSM 29,6..32,1 langs de rand). Open achtkante lantaarn voor het carillon (hier dicht met blinde
// spitsboognissen) tot NAP +36,4, uitgezwenkt kapje tot +37,9 (DSM-ring 37,3..37,6), achtzijdige spits tot +44,5 (DSM 43,6;
// bol, kruis en haan daarboven zijn te dun).
const TC=[-2.685,-.065],TH=2.83,ZE=nap(29.0);
const sq=(h,z)=>[[TC[0]-h,TC[1]-h,z],[TC[0]+h,TC[1]-h,z],[TC[0]+h,TC[1]+h,z],[TC[0]-h,TC[1]+h,z]];
const tband=z=>hull([...sq(TH,z-.35),...sq(TH+.25,z-.1),...sq(TH+.25,z)]);
const oct=(r,z)=>circle(TC,r,8,Math.PI/8).map(([u,v])=>[u,v,z]);
const tower=union([prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),B,ZE),hull([...sq(TH,ZE-.3),...sq(TH+.3,ZE)]),
  tband(nap(16.8)),tband(nap(20.7)),tband(nap(25.0)),
  hull([...sq(TH+.3,ZE),...sq(2.45,nap(30.3))]),hull([...sq(2.45,nap(30.3)),...sq(1.75,nap(33.0))]),
  hull([...oct(1.65,nap(32.9)),...oct(1.65,nap(36.4))]),hull([...oct(1.65,nap(36.4)),...oct(2.0,nap(36.75))]),
  hull([...oct(2.0,nap(36.75)),...oct(1.1,nap(37.9))]),hull([...oct(1.1,nap(37.9)),[TC[0],TC[1],nap(44.5)]])]);
// Barok poortje (1753) voor de westgevel: wit omlijst blok, 3,4 m breed en 0,35 m voor de gevel (foto's west).
const portal=prism(rect(TC[0]-TH-.35,TC[1]-1.7,TC[0]-TH+.1,TC[1]+1.7),B,nap(10.2));

// Steunberen: c op de gevel, n uitwendige normaal, w breedte, d diepte, met een lessenaarskap tot ztop.
const buttress=(c,n,w,d,ztop)=>{const t=[-n[1],n[0]],r=w/2,pts=[];for(const s of [-r,r])for(const [dd,z] of [[-.4,B],[d,B],[d,ztop-1.3],[-.4,ztop+.4]])pts.push([c[0]+t[0]*s+n[0]*dd,c[1]+t[1]*s+n[1]*dd,z]);return hull(pts)};
const bis=(a,b)=>unit(a[0]+b[0],a[1]+b[1]);
const bs=[];
// Zijbeuken (BAG: 0,9 m breed, 1,1..1,4 m voor de gevel), kap tot NAP +11,8 (foto zuid: tot circa twee derde van de wand).
for(const u of [5.3,10.65,16.05,21.4])bs.push(buttress([u,VAN],[0,1],.95,1.15,nap(11.8)));
for(const u of [5.05,10.35,15.6,20.85])bs.push(buttress([u,VAS],[0,-1],.95,u>20?1.4:.9,nap(11.8)));
bs.push(buttress([.1,VAN],[0,1],.9,1.2,nap(11.8)));
// Kapellen (BAG): Annakapel noord op u 33,15 en schuine hoeksteunberen; Mariakapel zuid op u 32,4 en 37,55, schuine
// hoeksteunberen op de westhoek, de zuidoosthoek en de afschuining; kap tot NAP +15,5 (DSM 13,8..16,2).
bs.push(buttress([33.15,VAA],[0,1],.9,1.15,nap(15.5)),buttress([UAW,VAA],unit(-1,1),1.0,1.3,nap(15.5)),buttress([UAE,VAA],unit(1,1),1.0,1.3,nap(15.5)));
const nCh=unit(3.0,-3.1);// normaal van de afschuining van de Mariakapel
bs.push(buttress([32.4,VMS],[0,-1],.95,1.3,nap(15.5)),buttress([37.55,VMS],[0,-1],1.0,1.25,nap(15.5)),buttress([UMW,VMS],unit(-1,-1),1.0,1.3,nap(15.5)),
  buttress([40.2,VMS],bis([0,-1],nCh),1.0,1.3,nap(15.5)),buttress(mid([40.2,VMS],[UME,-10.1]),nCh,1.0,1.2,nap(15.5)));
// Koor (BAG: noord op u 42,77; schuin op de hoeken van de sluiting), kap tot NAP +16,0 (DSM 15..17 op de hoeken).
const nDN=unit(1,1),nDS=unit(1,-1);
bs.push(buttress([42.77,VCN],[0,1],1.0,1.3,nap(16)),buttress([UC,VCN],bis([0,1],nDN),1.0,1.4,nap(16)),buttress([UC,VCS],bis([0,-1],nDS),1.0,1.4,nap(16)),
  buttress([UE,VC+1.875],bis([1,0],nDN),1.0,1.5,nap(16)),buttress([UE,VC-1.875],bis([1,0],nDS),1.0,1.5,nap(16)));

// Dakkapelletjes (luchtfoto en foto zuid: kleine leien kapjes van ca. 1 m): twee op elke zijbeuk, twee per zijde op schip en
// koor, één op de Annakapel en één op de Mariakapel.
const dormer=(f,n,w,z0,z1,z2,back=1.6)=>{const t=[-n[1],n[0]],pts=[];for(const s of [-w/2,w/2]){for(const z of [z0,z1])pts.push([f[0]+t[0]*s,f[1]+t[1]*s,z]);
  pts.push([f[0]+t[0]*s-n[0]*back,f[1]+t[1]*s-n[1]*back,z0],[f[0]+t[0]*s-n[0]*back,f[1]+t[1]*s-n[1]*back,z2])}
  pts.push([f[0],f[1],z2],[f[0]-n[0]*back,f[1]-n[1]*back,z2]);return hull(pts)};
const dm=(f,n,z)=>dormer(f,n,1.0,z-.3,z+1.0,z+1.6);
const dormers=[dm([7.2,8.0],[0,1],aisleN(8.0)),dm([18.0,8.0],[0,1],aisleN(8.0)),dm([7.0,-8.2],[0,-1],aisleS(-8.2)),dm([17.8,-8.2],[0,-1],aisleS(-8.2)),
  dm([12.0,2.6],[0,1],roofN(12,2.6)),dm([11.8,-3.1],[0,-1],roofN(11.8,-3.1)),dm([31.0,2.4],[0,1],roofC(31,2.4)),dm([31.0,-3.6],[0,-1],roofC(31,-3.6)),
  dm([33.2,10.0],[0,1],roofA(10.0)),dm([34.2,-12.6],[0,-1],roofM(34.2,-12.6))];

let solid=union([nave,choir,northAisle,southAisle,anna,maria,turret,...pinnacles,...gutters,tower,portal,...bs,...dormers]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1, spitse top (≥ 50°) zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[];
const W_=[-1,0],N_=[0,1],S_=[0,-1],E_=[1,0];
// Zijbeuken: één spitsboogvenster per travee (foto's noord en zuid: 2,0 m breed, NAP +7,2..12,3); zuidelijke ingang in de
// westelijke travee met een korter venster erboven.
for(const u of [2.6,8.0,13.3,18.7,24.1])cuts.push(niche([u,VAN],N_,2.0,nap(7.2),nap(12.3)));
for(const u of [7.7,12.9,18.2,24.1])cuts.push(niche([u,VAS],S_,2.0,nap(7.2),nap(12.1)));
cuts.push(niche([2.4,VAS],S_,1.5,B,nap(8.3),.45),niche([2.4,VAS],S_,1.8,nap(9.2),nap(12.1)));
// Lichtbeuk: één venster per travee boven de zijbeukdaken (foto zuid: 1,4 m breed, NAP +17,2..20,2).
for(const u of [2.5,7.85,13.1,18.45,24.1])cuts.push(niche([u,VNN],N_,1.4,nap(17.2),nap(20.2)),niche([u,VNS],S_,1.4,nap(17.2),nap(20.2)));
// Kapellen: hoge vensters (foto zuid: Mariakapel 2,6 m breed tot vlak onder de goot), in de oostgevel van de Annakapel en de
// vrije westgevel en oostzijde van de Mariakapel.
for(const u of [30.2,36.1])cuts.push(niche([u,VAA],N_,2.4,nap(7.0),nap(15.6)));
cuts.push(niche([UAE,VRA],E_,2.4,nap(7.0),nap(17.4)));
for(const u of [29.7,34.95])cuts.push(niche([u,VMS],S_,2.6,nap(7.0),nap(15.8)));
cuts.push(niche([UMW,-11.2],W_,2.0,nap(7.0),nap(14.5)),niche([UME,-8.7],E_,1.6,nap(7.0),nap(15.2)));
// Koor: hoge vensters in de noordwand, de vrije zuidtravee en de drie zijden van de sluiting (NAP +7,5..18,8).
for(const u of [40.6,44.85])cuts.push(niche([u,VCN],N_,2.0,nap(7.5),nap(18.8)));
cuts.push(niche([45.0,VCS],S_,1.6,nap(7.5),nap(18.8)));
cuts.push(niche(mid(choirFoot[1],choirFoot[2]),nDS,2.0,nap(7.5),nap(18.8)),niche([UE,VC],E_,2.0,nap(7.5),nap(18.8)),niche(mid(choirFoot[3],choirFoot[4]),nDN,2.0,nap(7.5),nap(18.8)));
// Toren (foto's west): deur in het poortje, rondboogvenster in de onderste geleding, gekoppelde galmgaten in de tweede en derde
// geleding en een gekoppeld venster boven de wijzerplaat; noord en zuid idem boven de belendende huizen.
const TW=[TC[0]-TH,TC[1]];
cuts.push(niche([TW[0]-.35,TW[1]],W_,1.8,B,nap(8.4),.6),niche(TW,W_,1.0,nap(14.4),nap(16.2)));
for(const [n,c] of [[W_,TW],[N_,[TC[0],TC[1]+TH]],[S_,[TC[0],TC[1]-TH]]]){cuts.push(niche(c,n,1.5,nap(17.7),nap(19.9)),niche(c,n,1.6,nap(21.6),nap(24.3)),niche(c,n,1.3,nap(27.2),nap(28.6)))}
// Lantaarn: per zijde een spitsboognis tussen de stijlen.
for(let k=0;k<8;k++){const a=Math.PI/8+(2*Math.PI*k)/8+Math.PI/8,ap=1.65*Math.cos(Math.PI/8);cuts.push(niche([TC[0]+ap*Math.cos(a),TC[1]+ap*Math.sin(a)],[Math.cos(a),Math.sin(a)],.75,nap(33.4),nap(36.1),.35))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels rondom (west voor de toren op de Markt, langs beide zijbeuken tussen de
// steunberen, voor de Anna- en Mariakapel en rond het koor). AHN-DTM: 5,0..5,4.
const gp=[[-6.4,TC[1]],[2.6,9.8],[18.7,9.8],[30.2,11.5],[39.8,VRA],[40.6,4.8],[50.1,VC],[45.0,-6.5],[44.2,-8.7],[34.95,-14.0],[7.7,-10.2],[18.2,-10.2]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Grote of Andreaskerk Hattem',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0244100000006401'],description:'Gotische basiliek met middenschip en lichtbeuk, zijbeuken onder lessenaarsdaken, koor met driezijdige sluiting, Annakapel met topgevels en Mariakapel met schilden en traptorentje, steunberen, spitsboogvensters en dakkapelletjes, en een romaanse westtoren met rondboogfriezen, klokvormig dak, achtkante lantaarn en spits; oorsprong aan de oostzijde van de toren op de as van het schip, X-as oost langs de nok (4,5° rechtsom van RD-oost).',realWorld:{groundNapM:NAP,naveRidgeNapM:28.35,naveEaveNapM:20.85,choirRidgeNapM:28.4,aisleEaveNapM:[13.05,12.8],annaRidgeNapM:20.7,mariaRidgeNapM:23.7,turretTopNapM:27.3,towerEaveNapM:29.0,lanternTopNapM:37.9,spireTopNapM:44.5,lengthM:55.0,widthM:23.7,towerPlanM:[5.63,5.67],rijksmonument:20973},sources:['https://nl.wikipedia.org/wiki/Grote_of_Andreaskerk_(Hattem)','https://www.wikidata.org/wiki/Q2975170','https://monumentenregister.cultureelerfgoed.nl/monumenten/20973','https://commons.wikimedia.org/wiki/Category:Grote_of_Andreaskerk','https://commons.wikimedia.org/wiki/File:Grote_kerk_hattem.jpg','https://commons.wikimedia.org/wiki/File:Hattem,_Grote_of_Andreaskerk._13-09-2021._(actm.)_06.jpg','https://commons.wikimedia.org/wiki/File:Hattem,_Grote_of_Andreaskerk._13-09-2021._(actm.)_07.jpg','https://commons.wikimedia.org/wiki/File:Hattem,_Grote_of_Andreaskerk._13-09-2021._(actm.)_02.jpg','https://commons.wikimedia.org/wiki/File:Hattemkerk.jpg','https://commons.wikimedia.org/wiki/File:Zicht_op_de_toren_met_open_peervorm_voor_het_carillon_-_Hattem_-_20103135_-_RCE.jpg','https://www.openstreetmap.org/way/271811140','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0244100000006401','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
