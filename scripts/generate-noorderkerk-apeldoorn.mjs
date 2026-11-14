import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Noorderkerk in Apeldoorn (Piet Joubertstraat 4), rijksmonument 514547: gebouwd in 1898 als Gereformeerde Kerk A naar ontwerp
// van J.A. Wijn, sinds 2006 kantoor en sinds 2022 appartementen. Neogotische kerk op de plattegrond van een Grieks kruis: de
// west- en oostarm zijn recht gesloten met een topgevel, de noord- en zuidarm hebben een driezijdige sluiting met op elke zijde
// een topgeveltje met steekkap; kruisvormig zadeldak met leien. Links van de westarm een toren met vier geledingen, vier
// aangekapte topgevels en een achtzijdige spits, rechts een tweelaags uitbouw met vijfzijdige sluiting en een achtzijdige
// spits, daartussen en de dwarsarmen lessenaarsdaken; voor de westgevel een portaal onder een schilddak met een middenrisaliet.
// De aanbouw tegen de oostgevel is in 2001 vervangen door nieuwbouw (BAG-pand 0200100003919374); die blijft PDOK.
// Stelsel: x langs de nok van de westarm naar het oosten (RD 21,0°, uit de lange BAG-zijden), y naar het noordnoordwesten,
// oorsprong op het snijpunt van de nokken (RD 193613,144 / 470775,064); z boven NAP +17,85, het maaiveld rond de kerk
// (AHN-DTM 17,7 aan de noord- en zuidkant tot 18,05 aan de straat; het 3D BAG-maaiveld 14,5 ligt in de inrit van de garage).
const slug='noorderkerk-apeldoorn',B=-.3,NAP=17.85,BN=NAP+B,O=[193613.144,470775.064],axis=[.93358,.35837];
// Dakvlakken als z_NAP <= a x + b y + c.
const roofed=(poly,planes,z=60)=>{let s=prism(poly,BN,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const zr=(planes,x,y)=>Math.min(...planes.map(([a,b,c])=>a*x+b*y+c));
const norm=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};

// Kruisdak: beide nokken op NAP +35,6 (AHN 35,4..35,7 over de hele lengte, 3D BAG 35,66), dakvlakken van 54,5° (AHN-vlakfit
// 1,395..1,414 op de west- en oostarm, 1,10..1,33 op de dwarsarmen waar kilgoten en dakkapellen meetellen).
// West- en oostarm (BAG): westgevel x = -14,575, oostgevel x = 10,375, muren op y = ±6,4; dwarsarmen muren op x = ±6,33, recht
// tot y = ±9,3 en dan driezijdig gesloten tot y = ±12,85 (voorzijde 5,5 m breed, schuine zijden onder 45°). Goot NAP +26,7.
const R=35.6,S=1.4,WH=6.4,NH=6.33,XW=-14.575,XE=10.375,YS=9.3,YF=12.85,FH=2.75,E=R-S*NH;
const WE=[[0,-S,R],[0,S,R]];
// Sluitingen: elk vlak gaat door de goot op zijn muur met dezelfde helling; de voorzijde loopt zo vanaf y = 6,5 omlaag, waar de
// nok in het AHN ophoudt (34,65 / 33,38 / 32,09 op y = 7,2 / 8,2 / 9,2).
const facets=[];for(const sy of [1,-1]){facets.push({a:[-FH,sy*YF],b:[FH,sy*YF],n:[0,sy],hw:2.4});
  for(const sx of [1,-1]){const a=[sx*NH,sy*YS],b=[sx*FH,sy*YF],n=norm([sx*(YF-YS),sy*(NH-FH)]);facets.push({a,b,n,hw:2.2})}}
for(const f of facets){f.m=[(f.a[0]+f.b[0])/2,(f.a[1]+f.b[1])/2];f.t=[-f.n[1],f.n[0]];f.d=f.n[0]*f.a[0]+f.n[1]*f.a[1]}
const NS=[[-S,0,R],[S,0,R],...facets.map(f=>[-S*f.n[0],-S*f.n[1],E+S*f.d])];
const nave=roofed(rect(XW,-WH,XE,WH),WE);
const transept=roofed([[-NH,-YS],[-FH,-YF],[FH,-YF],[NH,-YS],[NH,YS],[FH,YF],[-FH,YF],[-NH,YS]],NS);
// Topgeveltjes met steekkap op elk vlak van de sluitingen (RCE-foto's, luchtfoto): voorzijde 4,8 m breed met de nok op NAP +30,0
// (AHN 29,7..30,1 boven de voorzijde), schuine zijden 4,4 m; de steekkap loopt het schilddak in.
const gablets=facets.map(({m,t,n,hw})=>{const k=t[0]*m[0]+t[1]*m[1],D=3.5;
  return roofed([[m[0]+t[0]*hw,m[1]+t[1]*hw],[m[0]-t[0]*hw,m[1]-t[1]*hw],[m[0]-t[0]*hw-n[0]*D,m[1]-t[1]*hw-n[1]*D],[m[0]+t[0]*hw-n[0]*D,m[1]+t[1]*hw-n[1]*D]],
    [[-S*t[0],-S*t[1],E+S*hw+S*k],[S*t[0],S*t[1],E+S*hw-S*k]])});
// Gevelafdekking van de west- en oostgevel 0,3 m boven de dakvlakken.
const copings=[roofed(rect(XW,-WH,XW+.5,WH),[[0,-S,R+.3],[0,S,R+.3]]),roofed(rect(XE-.5,-WH,XE,WH),[[0,-S,R+.3],[0,S,R+.3]])];
// Goten: overstek van 0,35 m met een kraag van 45° eronder (bloktandlijsten op de foto's).
// Aan de binnenhoeken lopen de goten 0,4 m door onder het dak van de andere arm, zodat ze elkaar helemaal overlappen.
const eave=([a0,a1],[b0,b1],planes,{d=.35,e0=0,e1=0}={})=>{const L=Math.hypot(b0-a0,b1-a1),t=[(b0-a0)/L,(b1-a1)/L],n=[t[1],-t[0]],p=[];
  for(const [x0,y0] of [[a0-t[0]*e0,a1-t[1]*e0],[b0+t[0]*e1,b1+t[1]*e1]]){const x=x0-n[0]*.05,y=y0-n[1]*.05,zi=zr(planes,x,y),xo=x0+n[0]*d,yo=y0+n[1]*d,zo=zr(planes,xo,yo);
    p.push([x,y,zi-(2.1*d+.25)],[x,y,zi],[xo,yo,zo],[xo,yo,zo-.15])}return hull(p)};
const IN={e0:.4},OUT={e1:.4};
const eaves=[eave([-6.33,WH],[-10.4,WH],WE,IN),eave([XE,WH],[6.33,WH],WE,OUT),eave([-14.575,-WH],[-6.33,-WH],WE,OUT),eave([6.33,-WH],[XE,-WH],WE,IN),
  eave([NH,WH],[NH,YS],NS,IN),eave([-NH,YS],[-NH,WH],NS,OUT),eave([NH,-YS],[NH,-WH],NS,OUT),eave([-NH,-WH],[-NH,-YS],NS,IN)];

// Dakkapellen met steekkap (luchtfoto: op de west- en oostarm aan beide kanten twee bij de nok en één lager, op de dwarsarmen
// één per dakvlak bij de goot): 1,1 m breed, voorwand 0,75 m, steekkap van 50°.
const dormer=(x,y,dir,planes,w=.55,h=.75,k=1.2)=>{const t=[-dir[1],dir[0]],zf=zr(planes,x,y),D=2.0,kk=t[0]*x+t[1]*y;
  return roofed([[x+t[0]*w,y+t[1]*w],[x-t[0]*w,y-t[1]*w],[x-t[0]*w-dir[0]*D,y-t[1]*w-dir[1]*D],[x+t[0]*w-dir[0]*D,y+t[1]*w-dir[1]*D]],
    [[-k*t[0],-k*t[1],zf+h+k*w+k*kk],[k*t[0],k*t[1],zf+h+k*w-k*kk]]).trimByPlane([0,0,1],zf-.4)};
const dormers=[];
for(const s of [1,-1]){for(const [x,d] of [[-10.425,1.8],[-6.375,1.8],[-8.275,3.8],[6.025,1.8],[8.325,3.8]])dormers.push(dormer(x,s*d,[0,s],WE));
  for(const [x,y] of [[-5.2,7.5],[5.3,7.5]])dormers.push(dormer(x,s*y,[Math.sign(x),0],NS))}

// Steunberen: overhoeks op de hoeken van de sluitingen (0,8 m, 0,8 m uit de muur, tot NAP +24,2 met een kop van 45°), haaks op
// de hoeken van de westgevel (1,0 m, 0,5 m uit de gevel, tot NAP +26,0).
const pier=([x,y],nn,w,d,zt)=>{const n=norm(nn),t=[-n[1],n[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.1,BN],[d,BN],[d,zt],[-.1,zt+d+.1]])p.push([x+t[0]*s+n[0]*o,y+t[1]*s+n[1]*o,z]);return hull(p)};
const piers=[pier([XW,WH-.5],[-1,0],1.0,.5,26.0),pier([XW,-WH+.5],[-1,0],1.0,.5,26.0)];
for(const sy of [1,-1])for(const sx of [1,-1]){
  const side=[sx,0],diag=facets.find(f=>f.a[0]===sx*NH&&f.a[1]===sy*YS).n,front=[0,sy];
  piers.push(pier([sx*NH,sy*YS],[side[0]+diag[0],side[1]+diag[1]],.8,.8,24.2),pier([sx*FH,sy*YF],[front[0]+diag[0],front[1]+diag[1]],.8,.8,24.2))}

// Toren (BAG x -14,5..-10,4, y 6,4..10,5; AHN-top 49,69 op x -12,1..-12,8): onderbouw van 4,1 m in het vierkant met haakse
// steunberen tot NAP +29,0, versnijding op NAP +31,3 (RCE-foto's, geschaald op de spitshoogte), klokkenverdieping van 3,6 m tot
// de goot van de vier topgevels op NAP +35,5, topgevels tot NAP +40,3 (AHN 37,5 op 0,3 m binnen de gevel), achtzijdige spits tot
// NAP +49,9 (AHN 49,69; kruis en haan weggelaten).
const TC=[-12.45,8.45],H0=2.05,H1=1.8,ZS=31.3,ZG=35.5,ZW=40.3,ZT=49.9,KG=(ZW-ZG)/H1;
const sq=(h,z)=>[[TC[0]-h,TC[1]-h,z],[TC[0]+h,TC[1]-h,z],[TC[0]+h,TC[1]+h,z],[TC[0]-h,TC[1]+h,z]];
const belfry=rect(TC[0]-H1,TC[1]-H1,TC[0]+H1,TC[1]+H1);
const tower=union([prism(rect(TC[0]-H0,TC[1]-H0,TC[0]+H0,TC[1]+H0),BN,ZS),hull([...sq(H0,ZS-.01),...sq(H1,ZS+.25)]),
  roofed(belfry,[[-KG,0,ZW+KG*TC[0]],[KG,0,ZW-KG*TC[0]]]).trimByPlane([0,0,1],ZS),roofed(belfry,[[0,-KG,ZW+KG*TC[1]],[0,KG,ZW-KG*TC[1]]]).trimByPlane([0,0,1],ZS),
  hull([...Array.from({length:8},(_,i)=>{const a=Math.PI/8+i*Math.PI/4;return [TC[0]+1.9*Math.cos(a),TC[1]+1.9*Math.sin(a),ZG]}),[TC[0],TC[1],ZT]]),
  ...[[[TC[0]-H0,TC[1]+H0-.4],[-1,0]],[[TC[0]-H0,TC[1]-H0+.4],[-1,0]],[[TC[0]-H0+.4,TC[1]+H0],[0,1]],[[TC[0]+H0-.4,TC[1]+H0],[0,1]],[[TC[0]+H0,TC[1]+H0-.4],[1,0]]]
    .map(([c,n])=>pier(c,n,.8,.3,29.0))]);

// Uitbouw rechts van de westarm (BAG x -14,025..-10,575, sluiting tot y -12,25): twee lagen tot de goot op NAP +22,6, zadeldak
// met de nok langs y op NAP +26,4 (AHN 26,5) dat in het zuiden overgaat in een achtzijdige spits tot NAP +27,6 (AHN 27,5).
const AX=-12.3,AA=1.725,AY=-10.5,AE=22.6,AR=26.4,AT=27.6,AK=(AR-AE)/AA,RR=AA/Math.cos(Math.PI/8);
const oct=a=>[AX+RR*Math.cos(a),AY+RR*Math.sin(a)];
const annexPoly=[[AX-AA,-WH],oct(9*Math.PI/8),oct(11*Math.PI/8),oct(13*Math.PI/8),oct(15*Math.PI/8),[AX+AA,-WH]];
const annex=union([prism(annexPoly,BN,AE),roofed(rect(AX-AA,AY,AX+AA,-WH),[[-AK,0,AR+AK*AX],[AK,0,AR-AK*AX]]),
  hull([...Array.from({length:8},(_,i)=>{const [x,y]=oct(Math.PI/8+i*Math.PI/4);return [x,y,AE-.01]}),[AX,AY,AT]])]);
// Lessenaarsdaken: tussen toren en noordarm van NAP +24,3 tegen de westarm naar NAP +21,4 (AHN 23,0 en 21,8 halverwege), tussen
// uitbouw en zuidarm van NAP +22,7 naar NAP +21,3 (AHN 22,2 en 21,6).
const leanN=roofed(rect(TC[0]+H0,WH,-NH,8.82),[[0,-1.2,24.3+1.2*WH]]);
const leanS=roofed(rect(AX+AA,-8.8,-NH,-WH),[[0,.6,22.7+.6*WH]]);
// Portaal voor de westgevel (BAG x -16,275..-14,575, y -2,6..2,6): schilddak van 45° vanaf de goot op NAP +21,4, middenrisaliet
// van 2,8 m dat 0,2 m vooruitspringt met een topgevel en zadeldak tot NAP +23,8 (AHN 23,3).
const PX=-16.275,PE=21.4;
const porch=union([roofed(rect(PX,-2.6,XW+.1,2.6),[[1,0,PE-PX],[0,-1,PE+2.6],[0,1,PE+2.6]]),roofed(rect(PX-.2,-1.4,XW+.1,1.4),[[0,-1.71,23.8],[0,1.71,23.8]])]);

let solid=union([nave,transept,...gablets,...copings,...eaves,...dormers,...piers,tower,annex,leanN,leanS,porch]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP, spitse top (segment- en tudorbogen ook spits, want
// een ronde of vlakke nis zou een overhang geven).
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.5,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[];const W=[-1,0];
// Westgevel: tudorboogvenster boven het portaal, twee blinde spitsboognissen, drie klimmende nissen in de top, twee paar
// vensters naast het portaal; portaal: ingang in het risaliet (frontale RCE-foto's, maten geschat).
cuts.push(niche([XW,0],W,3.8,24.1,29.2,.4),niche([XW,4.3],W,1.4,22.2,27.0,.3),niche([XW,-4.3],W,1.4,22.2,27.0,.3),
  niche([XW,0],W,1.1,30.0,33.5,.3),niche([XW,1.6],W,1.0,29.6,31.9,.3),niche([XW,-1.6],W,1.0,29.6,31.9,.3));
for(const y of [3.1,4.0,-3.1,-4.0])cuts.push(niche([XW,y],W,.6,19.6,21.6,.3));
cuts.push(niche([PX-.2,0],W,1.5,18.2,22.0,.4));
// Toren: ingang en twee vensters in de westgevel, twee vensters in de noordgevel, drie nissen in de derde geleding, galmnis in
// de vierde geleding en een nis met de wijzerplaat in elke topgevel.
const TW=TC[0]-H0,TN=TC[1]+H0,TE=TC[0]+H0;
cuts.push(niche([TW,TC[1]],W,1.2,18.1,21.0,.35));
for(const o of [-.55,.55])cuts.push(niche([TW,TC[1]+o],W,.6,23.0,25.2,.3),niche([TC[0]+o,TN],[0,1],.6,23.0,25.2,.3));
for(const o of [-.85,0,.85])cuts.push(niche([TW,TC[1]+o],W,.65,26.8,30.2,.3),niche([TC[0]+o,TN],[0,1],.65,26.8,30.2,.3),niche([TE,TC[1]+o],[1,0],.65,26.8,30.2,.3));
for(const [c,n] of [[[TC[0]-H1,TC[1]],W],[[TC[0]+H1,TC[1]],[1,0]],[[TC[0],TC[1]-H1],[0,-1]],[[TC[0],TC[1]+H1],[0,1]]])cuts.push(niche(c,n,2.0,31.9,34.9,.35),niche(c,n,1.1,36.3,38.5,.25));
// Uitbouw: ingang in de westgevel.
cuts.push(niche([AX-AA,-7.9],W,1.2,18.1,21.0,.35));
// Oostarm: twee lancetvensters boven de waterlijst in beide zijgevels.
for(const x of [7.6,9.0])for(const s of [1,-1])cuts.push(niche([x,s*WH],[0,s],.8,22.6,25.4,.3));
// Sluitingen: per vlak drie gekoppelde vensters onder de waterlijst en een groot spitsboogvenster dat in het topgeveltje doorloopt.
for(const {m,n,hw} of facets){const t=[-n[1],n[0]],front=hw>2.3,big=front?1.9:1.7,o=front?.85:.75,sm=front?.6:.55;
  cuts.push(niche(m,n,big,22.8,front?27.7:27.4,.35));for(const s of [-o,0,o])cuts.push(niche([m[0]+t[0]*s,m[1]+t[1]*s],n,sm,19.8,21.6,.3))}
solid=solid.subtract(union(cuts)).translate([0,0,-NAP]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveldpunten 0,8 m buiten de muren: voor portaal en westgevel, noord van toren en lessenaarsdak, langs beide dwarsarmen en
// voor hun sluitingen, langs de oostarm en zuid van de uitbouw (AHN-DTM 17,7..18,05).
// Met groundOffset -0,3 lag de voet in de export maar 0,46 m (mediaan, min 0,23) onder het PDOK-maaiveld binnen de muren; met
// -0,45 is dat ongeveer 0,6 m.
const groundSamplePoints=[[-17.3,0],[-15.4,4.5],[-15.4,-4.5],[-12.45,11.3],[-8.3,9.6],[7.1,8.0],[0,13.7],[0,-13.7],[7.1,-8.0],[-8.3,-9.6],[-12.3,-13.1],[8.5,7.2],[8.5,-7.2]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Noorderkerk Apeldoorn',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0200100000800820'],
  description:'Noorderkerk in Apeldoorn (1898, J.A. Wijn): neogotische kruiskerk op een Grieks kruis met kruisvormig leien zadeldak, recht gesloten west- en oostarm met topgevel, driezijdig gesloten dwarsarmen met topgeveltjes en steekkappen, dakkapellen, overhoekse steunberen, toren met vier topgevels en achtzijdige spits links van de westgevel, tweelaags uitbouw met achtzijdige spits rechts, lessenaarsdaken en een portaal met risaliet; X langs de nok van de westarm naar het oosten (oostnoordoost), Y naar het noordnoordwesten, oorsprong op het snijpunt van de nokken op RD 193613,144, 470775,064, z = 0 op NAP +17,85.',
  realWorld:{groundNapM:NAP,ridgeNapM:R,eavesNapM:+E.toFixed(2),roofPitchDeg:54.5,crossM:[+(XE-XW).toFixed(2),+(2*YF).toFixed(2)],armWidthM:[2*WH,2*NH],
    towerShaftTopNapM:ZS,towerGableEavesNapM:ZG,towerGablesNapM:ZW,spireTopNapM:ZT,annexSpireNapM:AT,porchRidgeNapM:23.8,built:1898,architect:'J.A. Wijn',monument:'rijksmonument 514547'},
  sources:['https://www.reliwiki.nl/index.php?curid=12265','https://monumentenregister.cultureelerfgoed.nl/monumenten/514547',
    'https://commons.wikimedia.org/wiki/Category:Noorderkerk_(Apeldoorn)','https://www.wikidata.org/wiki/Q17467162','https://www.openstreetmap.org/way/263002858',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0200100000800820','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
