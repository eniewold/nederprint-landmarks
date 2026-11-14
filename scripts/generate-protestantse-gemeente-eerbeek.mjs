import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kruiskerk van de Protestantse Gemeente Eerbeek (gemeente Brummen), Dr. Gunningstraat 27; gemeentelijk monument. Gebouwd in
// 1930 als hervormde Dorpskerk naar ontwerp van H. van der Kloot Meijburg op de plaats van de neoromaanse kerk uit 1859, waarvan
// de toren (sterk gewijzigd) bleef staan; verbouwd 2008-2009 met een nieuwe aanbouw aan de zuidoostkant (Reliwiki). Zaalkerk
// onder één groot zadeldak van 57 graden dat aan beide langszijden tot vlak boven het maaiveld doorloopt, met een lage zijgang
// met lichtstrook, drie dwarse topgevels met spitsboogvensters (twee bij de zuidwestgevel, één naast de toren), portalen
// voor beide kopgevels en de vierkante toren met een uitgezwenkte voet en achtkante naaldspits. BAG-panden 0213100000108678
// (kerk) en 0213100000118016 (toren); de platte aanbouw 0213100000040331 blijft van PDOK.
// Gebouwstelsel: u langs de nok naar het noordoosten (62,1 graden in RD, alle BAG-gevels 62,1 of 152,1), v 90 graden linksom
// (noordwest); (u, v) = (0, 0) op de westhoek van het schip, RD 201705,43 / 457830,92. De oorsprong van het model ligt op
// (u, v) = (13,2, -7,75) op de nok. Alle hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +17,0 tot 17,3 (AHN dtm_05m,
// 3D BAG 17,04), het model staat op NAP +17,15.
const slug='protestantse-gemeente-eerbeek',deg=62.1,rad=deg*Math.PI/180,G0=17.15,B=G0-.3,U0=13.2,V0=-7.75;
const C0=[201705.43,457830.92],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
const facetNormal=(p,q)=>[q[1]-p[1],-(q[0]-p[0])];
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const offsetPoly=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit(facetNormal(a,p)),n2=unit(facetNormal(p,b)),m=[n1[0]+n2[0],n1[1]+n2[1]],k=d/(1+n1[0]*n2[0]+n1[1]*n2[1]);return [p[0]+m[0]*k,p[1]+m[1]*k]});
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
// Schilddak over een convexe veelhoek (tegen de klok in): elk muurstuk krijgt een dakvlak met helling k vanaf de goot zE; de
// goot ligt op een kraag die onder 45 graden d meter uitkraagt.
const hipped=(poly,k,zE,d=.25,skip=[])=>{const off=offsetPoly(poly,d),planes=[];
  poly.forEach((p,i)=>{if(!skip.includes(i)){const q=poly[(i+1)%poly.length];planes.push(edgePlane(off[i],facetNormal(p,q),k,zE))}});
  return trim(union([prism(poly,B,zE+6),hull([...at(poly,zE-d),...at(off,zE),...at(off,zE+6)])]),planes)};
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const NW=[0,1],SE=[0,-1],SW=[-1,0],NE=[1,0];

// Hoofddak (BAG: kopgevels op u = 0 en 26,44; zijmuren op v = 0 en -1,17 aan de noordwestkant, -14,33 tot -15,25 aan de
// zuidoostkant): zadeldak met helling 1,57 (57,5 graden; AHN-fit 1,55-1,6 aan beide kanten) en de nok op v = -7,75 en NAP +29,5
// (3D BAG 29,47, AHN 29,2-29,5 over de hele lengte). Het dak loopt door tot de goot van de lage zijgang (NAP +19,2 tot 19,6).
const RV=-7.75,RZ=29.5,K=1.57,EU=26.44;
const roof=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const mainPoly=[[0,0],[0,-10.21],[-.14,-10.21],[-.14,-15.09],[8.56,-15.09],[8.56,-14.33],[17.42,-14.33],[17.42,-15.25],[EU,-15.25],
  [EU,0],[20.42,0],[20.42,-1.17],[9.25,-1.17],[9.25,0]];
const nave=trim(prism(mainPoly,B,RZ+1),roof);
// Kopgevels: de topgevel steekt met een afdekking 0,3 m boven de dakvlakken uit (foto's van de noordoost- en zuidwestgevel).
const gables=[rect(EU-.6,-15.25,EU,0),[[0,0],[0,-10.21],[-.14,-10.21],[-.14,-15.09],[.46,-15.09],[.46,0]]].map(p=>trim(prism(p,B,RZ+1),roof.map(([a,b,c])=>[a,b,c+.3])));
// Zijgang: een vlakke lijst op NAP +19,9 (AHN 19,8; foto's 1930: een witte lijst boven de lichtstrook) aan de noordwestkant
// tussen u = 9,25 en 20,42 en aan de zuidoostkant tussen u = 8,56 en 17,42, 0,5 m breed tot in het dakvlak; aan de
// zuidoostkant tussen u = 17,42 en 26,44 een vlak dak op NAP +20,6 (AHN 20,5-20,6) tot het dakvlak.
const ledges=union([prism(rect(9.25,-1.75,20.42,-1.17),B,19.9),prism(rect(8.56,-14.33,17.42,-13.75),B,19.9),
  prism(rect(17.42,-15.25,EU,-13.35),B,20.6)]);
// Lage vleugels bij de zuidwestgevel (u = 0 tot 9,25 aan de noordwestkant, tot 8,56 aan de zuidoostkant): vlak dak op NAP +21,1
// (AHN 21,1-21,2 over 2,5 m breed) tot het hoofddak.
const wings=union([prism(rect(0,-2.6,9.25,0),B,21.1),prism(rect(-.14,-15.09,8.56,-12.9),B,21.1)]);
// Dwarse topgevels met de nok haaks op het hoofddak tot NAP +25,5 (AHN 25,4-25,5) en de goten op het vlakke dak van de vleugels
// (NAP +21,1): noordwest bij u = 3,5-9,0 (nok op 6,25, helling 1,6), zuidoost bij u = 3,44-8,56 (nok op 6,0, helling 1,72), en
// naast de toren bij u = 20,9-26,44 (nok op 23,67, helling 1,6; de voorgevel op v = -0,6 achter de toren).
const cross=(u0,u1,vOut,uc,k)=>trim(prism(rect(u0,Math.min(vOut,RV),u1,Math.max(vOut,RV)),B,26),[[k,0,25.5-k*uc],[-k,0,25.5+k*uc]]);
const crossGables=union([cross(3.5,9.0,0,6.25,1.6),cross(3.44,8.56,-15.09,6.0,1.72),cross(20.9,EU,-.6,23.67,1.6)]);
// Portalen voor de kopgevels (BAG, met afgeschuinde hoeken): zuidwest een schilddak met helling 1,2 vanaf NAP +20,0 (AHN tot
// 22,9), noordoost een laag schilddak met helling 0,4 vanaf NAP +19,9 (AHN 20,2-20,7) met een brede overstekende goot (foto).
const swPorch=hipped([[.3,-5.04],[-.82,-5.04],[-1.91,-6.18],[-1.91,-9.25],[-.9,-10.22],[-.14,-10.21],[.3,-10.21]],1.2,20.0,.25,[6]);
const nePorch=hipped([[EU-.3,-9.89],[28.08,-9.89],[28.57,-9.37],[28.57,-6.26],[27.88,-5.6],[EU-.3,-5.6]],.4,19.9,.35,[5]);

// Toren (BAG 0213100000118016: u = 23,19-26,46, v = 0-2,79; tot v = -0,25 in het kerkpand): de stenen schacht met een plint, een
// versnijding van 0,1 m onder de klokverdieping op NAP +27,0, de kroonlijst op NAP +31,3 met een uitgezwenkte vierkante voet die
// 0,4 m uitkraagt (AHN 32,1-32,6 langs de rand, 33,1 op 0,7 m uit het hart) en een achtkante naald met apothema 0,75 m tot NAP
// +40,2 (geschat uit drie foto's: de spits is 0,57-0,62 keer de hoogte van de schacht).
const TU0=23.19,TU1=26.46,TV0=-.25,TV1=2.79,TU=(TU0+TU1)/2,TV=(TV0+TV1)/2,T1=27.0,T2=31.3,TA=.75,TO=33.1,TT=40.2;
const tRect=d=>rect(TU0+d,TV0+d,TU1-d,TV1-d),plinth=offsetPoly(tRect(0),.12),tEave=offsetPoly(tRect(.1),.4);
const tower=union([
  hull([...at(plinth,B),...at(plinth,18.1),...at(tRect(0),18.22)]),
  prism(tRect(0),B,T1),prism(tRect(.1),T1-.1,T2),
  hull([...at(tRect(.1),T2-.45),...at(tEave,T2-.05),...at(tEave,T2+.15)]),
  hull([...at(tEave,T2+.14),...oct(TU,TV,TA,TO)]),
  hull([...oct(TU,TV,TA,TO-.01),[TU,TV,TT]])]);

// Vensters, deuren en galmgaten als blinde nissen; het plafond loopt onder 45 graden de muur in.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const square=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-.1],[0,z1],[-r,z1-.1]]};
const disc=(d,zc)=>Array.from({length:12},(_,k)=>{const t=k*Math.PI/6;return [d/2*Math.cos(t),zc+d/2*Math.sin(t)]});
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Noordoostgevel: het grote spitsboogvenster met drie lichten boven het portaal (foto), 4,4 m breed, NAP +21,0-25,4.
cuts.push(niche([EU,RV],NE,pointed(4.4,21.0,25.4),.4));
// Zuidwestgevel: klein venster in de top (foto 1930).
cuts.push(niche([-.14,RV],SW,pointed(.9,25.9,27.3)));
// Dwarse topgevels bij de zuidwestgevel: spitsboogvenster 2,4 m breed, NAP +19,1-23,2 (foto 1930).
cuts.push(niche([6.25,0],NW,pointed(2.4,19.1,23.2),.4),niche([6.0,-15.09],SE,pointed(2.4,19.1,23.2),.4));
// Vleugels: twee rondboogvensters per kant naast de dwarsgevel, NAP +18,6-20,2.
for(const u of [.9,2.7]){cuts.push(niche([u,0],NW,pointed(.9,18.6,20.2)),niche([u,-15.09],SE,pointed(.9,18.6,20.2)))}
// Lichtstrook van de noordwestelijke zijgang: vijf vensters van 1,0 m onder de lijst (foto's 1930), NAP +18,2-19,4.
for(const u of [10.8,12.8,14.8,16.8,18.8])cuts.push(niche([u,-1.17],NW,square(1.0,18.2,19.4)));
// Toren: rondboogdeur in de noordoostgevel, venster met drie lichten laag in de noordwestgevel, wijzerplaten als ronde nissen
// van 1,5 m op NAP +28,5 en galmgaten van 2,2 x 0,9 m onder de kroonlijst (foto's).
cuts.push(niche([TU1,TV+.6],NE,pointed(1.1,G0+.05,19.9)),niche([TU,TV1],NW,square(1.8,18.6,19.7)));
for(const [p,n] of [[[TU,TV1-.1],NW],[[TU1-.1,TV],NE],[[TU0+.1,TV],SW],[[TU,TV0+.1],SE]]){
  if(n!==SE)cuts.push(niche(p,n,disc(1.5,28.5),.3));cuts.push(niche(p,n,square(2.2,30.0,30.9),.3))}

const solid=union([nave,...gables,ledges,wings,crossGables,swPorch,nePorch,tower]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): langs de noordwestgevel en naast de toren, voor beide
// portalen en kopgevels, en langs de zuidoostgevel bij de vleugel (de rest van die kant grenst aan de aanbouw).
const gp=[[1.5,.8],[6,.8],[12,-.4],[17,-.4],[21.6,.7],[27.2,1.4],[27.2,-2.5],[29.4,-7.7],[27.2,-12.8],[-.9,-2.5],[-2.7,-7.7],[-.9,-12.8],[2,-15.9],[6,-15.9]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Kruiskerk Eerbeek',origin:O,xAxis:axis,groundOffsetMetres:-.4,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0213100000108678','NL.IMBAG.Pand.0213100000118016'],
  description:'Kruiskerk van de Protestantse Gemeente Eerbeek (Dr. Gunningstraat 27, 1930, H. van der Kloot Meijburg): zaalkerk onder één groot zadeldak van 57 graden tot vlak boven het maaiveld, met topgevels die boven het dak uitsteken, een lage zijgang met lichtstrook, drie dwarse topgevels met spitsboogvensters, portalen voor beide kopgevels en de vierkante toren van de kerk uit 1859 met galmgaten, wijzerplaten, uitgezwenkte voet en achtkante naaldspits; X langs de nok naar het noordoosten, Y naar het noordwesten, oorsprong op de nok midden in de kerk op het maaiveld (NAP +17,15).',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,roofPitchDeg:57.5,aisleLedgeNapM:19.9,wingRoofNapM:21.1,crossGableRidgeNapM:25.5,towerCorniceNapM:T2,spireBaseNapM:TO,spireTopNapM:TT,towerM:[+(TU1-TU0).toFixed(2),+(TV1-TV0).toFixed(2)],churchM:[EU,15.25],built:1930,architect:'H. van der Kloot Meijburg',towerBuilt:'1859, gewijzigd 1930',renovated:'2008-2009'},
  sources:['https://reliwiki.nl/index.php/Eerbeek,_Doctor_Gunningstraat_27_-_Kruiskerk','https://reliwiki.nl/index.php/Eerbeek,_Doctor_Gunningstraat_27_-_Dorpskerk_(1859_-_1930)','https://commons.wikimedia.org/wiki/File:Kerk_Nederlands_Hervormde_Gemeente_-_Reformed_Church_(4440284155).jpg','https://www.openstreetmap.org/way/58053290','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0213100000108678','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
