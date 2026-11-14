import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Franciscuskerk Wolvega (Lycklamaweg): kruisvormige pseudobasiliek uit 1938-1939 van J.Th.J. en P.J.J.M. Cuypers,
// met de toren van de vorige kerk (W. te Riele, 1913-1914, het bouwjaar dat de BAG noemt) op de zuidwestelijke hoek van
// de voorgevel. Schip en zijbeuken onder één zadeldak met een knik boven de zijbeuken, een iets lager dwarsschip met
// topgevels, een breed koor met een halve twaalfhoekige sluiting en een lage kooromgang met lessenaarsdak, een lager
// voorhuis met asymmetrische topgevel, een veelhoekige doopkapel, een ronde traptoren tegen de toren en een sacristievleugel
// met zadeldak. Eén BAG-pand.
// Stelsel: u zuidoost langs de nok (RD -54,83° vanaf oost, uit de lange gevels in de BAG), v noordoost; in dit script
// u = 0 / v = 0 op RD 196885,0 / 543613,0 en aan het eind verschoven naar het hart van de viering (u 30,1, v 1,5).
// z boven NAP +0,85: het AHN-DTM loopt van NAP +1,65 voor de voorgevel naar +1,2 langs het schip en +0,8 achter het koor.
const slug='sint-franciscuskerk-wolvega',B=-.3,NAP=.85,UC=30.1,VC=1.5;
const ang=-54.83*Math.PI/180,RD0=[196885,543613],axis=[+Math.cos(ang).toFixed(6),+Math.sin(ang).toFixed(6)];
const O=[+(RD0[0]+axis[0]*UC-axis[1]*VC).toFixed(3),+(RD0[1]+axis[1]*UC+axis[0]*VC).toFixed(3)];
const nap=z=>z-NAP;
const roofed=(poly,planes,z=45)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Vlak dat door de rand p-q van een linksom gegeven veelhoek op hoogte zE gaat en met helling s naar binnen oploopt.
const edgePlane=(p,q,zE,s)=>{const du=q[0]-p[0],dv=q[1]-p[1],l=Math.hypot(du,dv),m=[dv/l,-du/l];return [-s*m[0],-s*m[1],zE+s*(m[0]*p[0]+m[1]*p[1])]};
const ccwPoly=pts=>{let a=0;for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];a+=p[0]*q[1]-q[0]*p[1]}return a>0?pts:[...pts].reverse()};
// Bakgoot langs een rand p-q (buitennormaal links van de looprichting voor een rechtsom gelopen rand, dus geef de normaal
// expliciet mee): kraag van 45° tot 0,3 m buiten de muur, bovenkant 0,1 m boven de goot, achterkant in het dakvlak.
const gutter=(p,q,m,zE,ext=.3)=>{const du=q[0]-p[0],dv=q[1]-p[1],l=Math.hypot(du,dv),t=[du/l,dv/l],pts=[];
  for(const [P,s] of [[p,-ext],[q,ext]])for(const [d,z] of [[0,zE-.6],[.3,zE-.3],[.3,zE+.1],[-.3,zE+.1]])pts.push([P[0]+t[0]*s+m[0]*d,P[1]+t[1]*s+m[1]*d,z]);return hull(pts)};

// Schip met zijbeuken (BAG: langsgevels v -7,54 en 10,56, westgevel u 4,3, dwarsschip vanaf u 24,74). Dak (3D BAG LoD2.2
// en AHN-DSM): nok NAP +19,79 op v 1,5, helling 1,15 tot de knik op 7,1 m uit de as (NAP +11,6), daarna 0,66 tot de
// muur op 9,05 m (NAP +10,34).
const S=1.15,R=nap(19.79),DK=7.1,S2=.66,KZ=R-S*DK,HW=9.05,EN=KZ-S2*(HW-DK);
const main=[[0,-S,R+S*VC],[0,S,R-S*VC]],aisle=[[0,-S2,KZ+S2*(VC+DK)],[0,S2,KZ-S2*VC+S2*DK]];
const naveRect=rect(4.2,VC-HW,25,VC+HW);
const nave=union([roofed(naveRect,main),roofed(naveRect,aisle)]);
// Middenschip over viering en koor: hetzelfde hoofddak tot het hart van de koorsluiting.
const UA=36.98,AP=6.7,EC=R-S*AP;// koor: halve twaalfhoek om (36,98, 1,5), apothema 6,7 (AHN), goot NAP +12,1
const t15=Math.tan(Math.PI/12);
const polyAround=(ap,u0)=>{const rv=ap/Math.cos(Math.PI/12),p=[[u0,VC-ap]];for(const deg of [-75,-45,-15,15,45,75]){const a=deg*Math.PI/180;p.push([UA+rv*Math.cos(a),VC+rv*Math.sin(a)])}p.push([u0,VC+ap]);return p};
const choirPoly=polyAround(AP,24.9);
const choirPlanes=[];for(let i=0;i<choirPoly.length-1;i++)choirPlanes.push(edgePlane(choirPoly[i],choirPoly[i+1],EC,S));
const choir=roofed(choirPoly,choirPlanes);
// Kooromgang: buitenmuur halve twaalfhoek met apothema 8,5 (BAG: zijden v -7,06 en 9,92, facetten op 30° en 60°),
// lessenaarsdak van NAP +6,9 tegen de koormuur naar NAP +5,73 op de buitenmuur.
const AA=8.5,ZA=nap(6.9),SA=(ZA-nap(5.73))/(AA-AP);
const ambPoly=polyAround(AA,35.4);
const ambPlanes=[];for(let i=0;i<ambPoly.length-1;i++)ambPlanes.push(edgePlane(ambPoly[i],ambPoly[i+1],ZA-SA*(AA-AP),SA));
const ambulatory=roofed(ambPoly,ambPlanes);
// Dwarsschip (BAG u 24,74..35,5, v -12,17..15,17): nok NAP +18,39 op u 30,1, helling 1,16, topgevels aan beide einden.
const ST=1.16,TR=nap(18.39),TU0=24.74,TU1=35.5,TV0=-12.17,TV1=15.17,ET=TR-ST*(TU1-UC);
const trPlanes=[[-ST,0,TR+ST*UC],[ST,0,TR-ST*UC]];
const transept=roofed(rect(TU0,TV0,TU1,TV1),trPlanes);
// Hoekbouwen tussen dwarsschip en kooromgang: lessenaarsdaken tegen de oostmuur van het dwarsschip (3D BAG helling 1,0..1,09).
const neBlock=roofed(rect(35.3,VC+AP,37.47,13.19),[[-1.08,0,nap(9.25)+1.08*35.5]]);
const swBlock=union([roofed(rect(35.3,-10.15,39.03,VC-AP),[[-1,0,nap(8.7)+35.5]]),prism(rect(35.3,-10.15,39.03,VC-AP),B,nap(5.4))]);
// Sacristievleugel (BAG u 34,97..49,5, v -16,33..-10,15): zadeldak, nok NAP +9,06 op v -13,24, helling 1,16, topgevels;
// lage verbinding met het dwarsschip (BAG) met plat dak op NAP +5,0.
const WR=nap(9.06),WV=-13.24,SW_=1.16,EW=WR-SW_*3.09;
const wing=roofed(rect(34.97,-16.33,49.5,-10.15),[[0,-SW_,WR+SW_*WV],[0,SW_,WR-SW_*WV]]);
const link=prism([[32.49,-12.1],[35,-12.1],[35,-14.42],[33.74,-14.42],[33.74,-13.39],[32.49,-13.39]],B,nap(5.0));
// Voorhuis (BAG u -0,55..4,4, v -2,03..7,95): eigen zadeldak, nok NAP +14,6 op v 1,5, helling 1,2, loopt tegen de toren.
const SF=1.2,FR=nap(14.6),EF=FR-SF*(7.95-VC);
const front=roofed(rect(-.55,-2.3,4.5,7.95),[[0,-SF,FR+SF*VC],[0,SF,FR-SF*VC]]);
const frontCoping=roofed(rect(-.65,-2.3,-.2,8.0),[[0,-SF,FR+.35+SF*VC],[0,SF,FR+.35-SF*VC]]);
const naveCoping=roofed(rect(4.2,VC-HW,4.65,VC+HW),[[0,-S,R+.35+S*VC],[0,S,R+.35-S*VC]]);
const trCoping=[roofed(rect(TU0-.05,TV1-.45,TU1+.05,TV1+.05),trPlanes.map(([a,b,c])=>[a,b,c+.35])),roofed(rect(TU0-.05,TV0-.05,TU1+.05,TV0+.45),trPlanes.map(([a,b,c])=>[a,b,c+.35]))];
// Doopkapel op de noordhoek van het voorhuis (BAG: veelhoek u 1,55..4,4, v 7,95..11,6 met afgeschuinde hoek): schilddak
// van NAP +5,4 met helling 0,65 tegen voorhuis en schip (3D BAG 0,62).
const bapPoly=ccwPoly([[1.55,7.8],[1.55,10.59],[2.46,11.6],[4.5,11.6],[4.5,7.8]]);
const bapPlanes=[];for(let i=0;i<bapPoly.length;i++){const p=bapPoly[i],q=bapPoly[(i+1)%bapPoly.length];if(Math.max(p[0],q[0])>4.4&&Math.min(p[0],q[0])>4.4)continue;if(p[1]<7.9&&q[1]<7.9)continue;bapPlanes.push(edgePlane(p,q,nap(5.4),.65))}
const baptistry=roofed(bapPoly,bapPlanes);
// Biechtstoelnissen tussen de steunberen (BAG u 15,5..19,25, 0,8 m uit beide langsgevels): lessenaarsdak NAP +5,0 → +3,9.
const bayN=roofed(rect(15.49,10.4,19.26,11.35),[[0,-1.4,nap(5.0)+1.4*10.56]]);
const bayS=roofed(rect(15.48,-8.33,19.23,-7.4),[[0,1.4,nap(5.0)+1.4*7.54]]);
// Lage gang naar de pastorie langs de zuidwestgevel (BAG u 5,31..12,15, v -9,9..-7,5), plat op NAP +4,3.
const passage=prism(rect(5.31,-9.9,12.15,-7.4),B,nap(4.3));

// Toren (W. te Riele 1913-1914) op de zuidwesthoek van de voorgevel: BAG u -0,66..4,3, v -7,05..-2,03. Onderbouw tot
// NAP +13,0, terugspringende schacht van 4,6 m tot de kroonlijst op NAP +22,0 (AHN-DSM 22..24 op de schachtrand),
// achtkante leien spits met uitlopende voet (foto 1991) van apothema 2,55 op NAP +22,35 naar 1,7 op +24,6 en een naald
// tot NAP +39,9 (AHN-DSM max 39,2 op 0,4 m van de top), vier wijzerplaatgevels in de voet van de spits.
const TC=[1.82,-4.54],TH=2.3;
const sq=(h,z)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[TC[0]+a*h,TC[1]+b*h,z]);
const oct=(ap,z)=>{const rc=ap/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [TC[0]+rc*Math.cos(a),TC[1]+rc*Math.sin(a),z]})};
const towerBase=union([prism(rect(-.66,-7.05,4.3,-2.03),B,nap(13.0)),prism(rect(3.3,-7.7,4.45,-6.9),B,nap(14.9))]);// met vulstuk naar traptoren en schip
const towerStep=hull([[-.66,-7.05,nap(13.0)],[4.3,-7.05,nap(13.0)],[4.3,-2.03,nap(13.0)],[-.66,-2.03,nap(13.0)],...sq(TH,nap(13.25))]);
const shaft=prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),nap(13),nap(22.0));
const cornice=hull([...sq(TH,nap(21.7)),...sq(TH+.25,nap(21.95)),...sq(TH+.25,nap(22.35))]);
const skirt=hull([...oct(2.55,nap(22.3)),...oct(1.7,nap(24.6))]);
const needle=hull([...oct(1.7,nap(24.5)),[TC[0],TC[1],nap(39.9)]]);
const clockGables=[];for(const [nu,nv] of [[1,0],[-1,0],[0,1],[0,-1]]){const tu=-nv,tv=nu,pts=[];
  for(const d of [2.55,1.2])for(const [s,z] of [[-1.1,nap(22.3)],[1.1,nap(22.3)],[0,nap(24.9)]])pts.push([TC[0]+nu*d+tu*s,TC[1]+nv*d+tv*s,z]);clockGables.push(hull(pts))}
// Hoeksteunberen op de vrije westhoek van de toren tot NAP +12,0 met schuine afzaat.
const butt=(c,m,w,d,ztop)=>{const t=[-m[1],m[0]],r=w/2,pts=[];for(const s of [-r,r])for(const [dd,z] of [[-.2,B],[d,B],[d,ztop-d],[-.2,ztop+.2]])pts.push([c[0]+t[0]*s+m[0]*dd,c[1]+t[1]*s+m[1]*dd,z]);return hull(pts)};
const towerButt=[butt([-.66,-6.6],[-1,0],.9,.5,nap(12)),butt([-.2,-7.05],[0,-1],.9,.5,nap(12)),butt([-.66,-2.5],[-1,0],.9,.5,nap(12))];
// Ronde traptoren tegen de zuidwestzijde van de toren (BAG u 2,4..4,35, v tot -8,68): straal 1,0, kegeldak NAP +15,0 → +17,9.
const TT=[3.38,-7.68],ring=(r,z,n=16)=>Array.from({length:n},(_,k)=>[TT[0]+r*Math.cos(2*Math.PI*k/n),TT[1]+r*Math.sin(2*Math.PI*k/n),z]);
const turret=union([hull([...ring(1.0,B),...ring(1.0,nap(15.0))]),hull([...ring(1.15,nap(14.85)),...ring(1.15,nap(15.05)),[TT[0],TT[1],nap(17.9)]]),hull([...ring(1.0,nap(14.7)),...ring(1.15,nap(14.85))])]);

// Steunberen (BAG 0,55 x 1,0 m, hier 0,6 breed) met schuine afzaat onder de goot.
const buttresses=[];
for(const u of [4.6,9.7,14.81,19.93]){buttresses.push(butt([u,10.56],[0,1],.6,1.0,nap(8.8)))}
for(const u of [14.8,19.91]){buttresses.push(butt([u,-7.54],[0,-1],.6,1.0,nap(8.8)))}
// Dwarsschip: twee haakse beren op elke vrije hoek van de topgevels (BAG).
for(const [c,m] of [[[25.03,15.17],[0,1]],[[24.74,14.9],[-1,0]],[[35.22,15.17],[0,1]],[[35.5,14.88],[1,0]],[[25.02,-12.17],[0,-1]],[[24.74,-11.9],[-1,0]]])buttresses.push(butt(c,m,.6,1.0,nap(10.6)));
// Koor: beren op de hoeken van de bovenmuur, van de omgang tot onder de goot (AHN-DSM op de hoeken NAP +9..11).
for(const deg of [-75,-45,-15,15,45,75]){const a=deg*Math.PI/180,rv=AP/Math.cos(Math.PI/12),c=[UA+rv*Math.cos(a),VC+rv*Math.sin(a)];buttresses.push(butt(c,[Math.cos(a),Math.sin(a)],.8,1.0,nap(11.0)))}
// Omgang: beren op de hoeken van de buitenmuur tot onder de goot.
for(const deg of [-75,-45,-15,15,45,75]){const a=deg*Math.PI/180,rv=AA/Math.cos(Math.PI/12),c=[UA+rv*Math.cos(a),VC+rv*Math.sin(a)];buttresses.push(butt(c,[Math.cos(a),Math.sin(a)],.6,.5,nap(5.2)))}

// Goten (wit, op alle foto's): schip, dwarsschip buiten het schip, koor, omgang, voorhuis en sacristie.
const gut=[];
gut.push(gutter([4.3,VC+HW],[24.74,VC+HW],[0,1],EN),gutter([4.3,VC-HW],[24.74,VC-HW],[0,-1],EN));
for(const [u,m] of [[TU0,[-1,0]],[TU1,[1,0]]]){const lim=u===TU0?[VC-HW,VC+HW]:[VC-AP,VC+AP];gut.push(gutter([u,TV0],[u,lim[0]],m,ET,0),gutter([u,lim[1]],[u,TV1],m,ET,0))}
for(let i=0;i<choirPoly.length-1;i++){const p=choirPoly[i],q=choirPoly[i+1];if(Math.max(p[0],q[0])<TU1+.1)continue;const p2=p[0]<TU1?[TU1,p[1]]:p,q2=q[0]<TU1?[TU1,q[1]]:q;const du=q2[0]-p2[0],dv=q2[1]-p2[1],l=Math.hypot(du,dv);gut.push(gutter(p2,q2,[dv/l,-du/l],EC,.05))}
for(let i=1;i<ambPoly.length-2;i++){const p=ambPoly[i],q=ambPoly[i+1],du=q[0]-p[0],dv=q[1]-p[1],l=Math.hypot(du,dv);gut.push(gutter(p,q,[dv/l,-du/l],nap(5.73),.05))}
gut.push(gutter([-.55,7.95],[1.55,7.95],[0,1],EF,0));
gut.push(gutter([34.97,-10.15],[49.5,-10.15],[0,1],EW),gutter([34.97,-16.33],[49.5,-16.33],[0,-1],EW));

let solid=union([nave,choir,ambulatory,transept,neBlock,swBlock,wing,link,front,frontCoping,naveCoping,...trCoping,baptistry,bayN,bayS,passage,
  towerBase,towerStep,shaft,cornice,skirt,needle,...clockGables,...towerButt,turret,...buttresses,...gut]);

// Blinde nissen met spitse top (≥ 50°): c op de gevel, n buitennormaal, w breedte, z0..z1 in NAP.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,nap(z0)],[r,nap(z0)],[r,nap(z1)-1.2*r],[0,nap(z1)],[-r,nap(z1)-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[],N_=[0,1],S_=[0,-1],W_=[-1,0];
// Zijbeuken: per travee drie lancetten, de middelste hoger (foto's noordoost- en zuidwestgevel).
for(const u of [7.15,12.26,17.38,22.48])for(const [v,n] of [[VC+HW,N_],[VC-HW,S_]])for(const [s,top] of [[-1.15,8.9],[0,9.5],[1.15,8.9]])cuts.push(niche([u+s,v],n,.8,u>15&&u<20?5.6:4.9,top));
// Dwarsschipgevels: vijf lancetten, oplopend naar het midden (foto noordoostgevel).
for(const [v,n] of [[TV1,N_],[TV0,S_]])for(const [s,top] of [[-2.6,10.0],[-1.3,11.2],[0,12.3],[1.3,11.2],[2.6,10.0]])cuts.push(niche([UC+s,v],n,.85,3.6,top));
// Koor: één hoog venster per facet boven de omgang; omgang: drie kleine lancetten per facet.
for(const deg of [-60,-30,0,30,60]){const a=deg*Math.PI/180,m=[Math.cos(a),Math.sin(a)];cuts.push(niche([UA+AP*m[0],VC+AP*m[1]],m,1.0,7.6,11.2));
  for(const s of [-1.2,0,1.2])cuts.push(niche([UA+AA*m[0]-m[1]*s,VC+AA*m[1]+m[0]*s],m,.55,2.5,4.6))}
// Sacristie: vensters in de zuidwestgevel.
for(const u of [37.5,40.5,43.5,46.5])cuts.push(niche([u,-16.33],S_,.8,2.2,4.5));
// Voorgevel: spitsboogportaal met drie lancetten erboven (foto's 1991 en archimon), deur en vensters in de toren,
// galmgaten (twee per zijde) in de schacht.
cuts.push(niche([-.55,VC],W_,2.4,1.5,5.6,.45));
for(const [s,top] of [[-1.3,10.3],[0,11.4],[1.3,10.3]])cuts.push(niche([-.55,VC+s],W_,.9,6.6,top));
cuts.push(niche([-.66,TC[1]],W_,1.3,1.5,4.4,.45),niche([-.66,TC[1]],W_,.8,6.5,9.6));
for(const [nu,nv] of [[1,0],[-1,0],[0,1],[0,-1]])for(const s of [-.75,.75])cuts.push(niche([TC[0]+nu*TH+(-nv)*s,TC[1]+nv*TH+nu*s],[nu,nv],.85,15.6,20.6,.3));
cuts.push(niche([1.55,9.3],W_,.8,2.4,4.4),niche([3.4,11.6],N_,.8,2.4,4.4));
solid=solid.subtract(union(cuts)).translate([-UC,-VC,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de muren rondom (voorgevel en toren, beide langsgevels, dwarsschipgevels, koor),
// in modelcoördinaten (u - 30,1, v - 1,5). De laagste (NAP +0,8 achter het koor) bepaalt de hoogte.
const gp=[[-1.4,0],[-1.4,-6],[7,12.3],[17,12.3],[7,-9.3],[17,-9.3],[30,16.0],[30,-13.0],[41,11.2],[46.3,1.5],[43,-7.3]].map(([u,v])=>[+(u-UC).toFixed(2),+(v-VC).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Franciscuskerk Wolvega',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0098100000023483'],description:'Kruisvormige pseudobasiliek (Cuypers, 1938-1939) met geknikt zadeldak over schip en zijbeuken, lager dwarsschip met topgevels, halve twaalfhoekige koorsluiting met lage kooromgang, voorhuis met doopkapel, sacristievleugel en de toren van 1913-1914 met ronde traptoren, wijzerplaatgevels en achtkante naaldspits; oorsprong in het hart van de viering, X-as zuidoost langs de nok.',realWorld:{groundNapM:NAP,naveRidgeNapM:19.79,naveEaveNapM:+(EN+NAP).toFixed(2),transeptRidgeNapM:18.39,choirEaveNapM:+(EC+NAP).toFixed(2),frontRidgeNapM:14.6,towerCorniceNapM:22.0,spireTopNapM:39.9,lengthM:50.2,naveWidthM:18.1,transeptLengthM:27.3,built:'1913-1914 (toren), 1938-1939 (kerk)'},sources:['https://archimon.nl/friesland/wolvegafranciscus.html','https://commons.wikimedia.org/wiki/File:Parochiekerk_Sint_Franciscus_in_Wolvega,_21-11-1991,_signatuur_74923.jpg','https://commons.wikimedia.org/wiki/File:Rooms-katholieke_parochiekerk_Sint_Franciscus_in_Wolvega,_21-11-1991,_signatuur_74924.jpg','https://commons.wikimedia.org/wiki/File:Wolvega-lycklamaweg-00000006.jpg','https://www.openstreetmap.org/way/268266868','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0098100000023483','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
