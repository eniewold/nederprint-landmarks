import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Onze-Lieve-Vrouw Onbevlekt Ontvangenkerk, Rijksweg 186 in Rijckholt (BAG-woonplaats Gronsveld, gemeente Eijsden-Margraten):
// neogotische kloosterkerk van de Franse dominicanen, die zich hier in 1882 vestigden. Kapel van 1882, in 1903 uitgebreid voor de
// dorpsbewoners, in 1921 twee zijbeuken; het klooster is na 1979 afgebroken op de kerk, een rectorswoning met sacristie en het
// jeugdlokaal na. Laag, langgerekt bakstenen schip zonder toren onder één steil zadeldak (45°) met een dakruiter, aan de
// Rijksweg een topgevel met steunberen en een portaal, aan de achterkant (koor) een schild met een dwarse kap naar het zuiden.
// Langs het voorste deel aan beide zijden zijbeuken met dwarse puntgevels (vier aan de noordkant, twee aan de zuidkant), aan
// de zuidkant verder een platte zijbeuk; haaks naar het zuiden de overgebleven kloostervleugel met een lager zadeldak en
// daarlangs aan de straat een laag huis met een dwars puntgeveltje bij de deur.
// Stelsel: u langs de nok van het koor (west, achter) naar de voorgevel aan de Rijksweg (oost), -9,75° vanaf oost (BAG-
// langsmuren van het schip -9,76 en -9,74°); v haaks naar het noorden; (0, 0) op RD 179300,37 / 312302,16, op de nok van het
// schip. z boven NAP +59,7 (AHN-DTM rondom 59,5..59,9; aan de straatkant 59,8..59,9).
const slug='onze-lieve-vrouw-onbevlekt-ontvangenkerk-gronsveld',B=-.3,G=59.7,O=[179300.37,312302.16],ANG=-9.75*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=30,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Zadeldak met de nok langs v (gevels naar ±v) of langs u (gevels naar ±u), goot E, helling k per m.
const gableAlongV=(u0,u1,v0,v1,E,k)=>{const h=(u1-u0)/2,c=(u0+u1)/2,P=E+k*h;return roofed(rect(u0,v0,u1,v1),[[k,0,P-k*c],[-k,0,P+k*c]])};
const gableAlongU=(u0,u1,v0,v1,E,k)=>{const h=(v1-v0)/2,c=(v0+v1)/2,P=E+k*h;return roofed(rect(u0,v0,u1,v1),[[0,k,P-k*c],[0,-k,P+k*c]])};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
// Kroonlijst op een kraag van 45° langs een langsmuur op v = w (s = 1 noordkant, -1 zuidkant), bovenkant muur E.
const corV=(s,u0,u1,w,E,o=.35)=>{const i=w-s*.05,x=w+s*o;return hull([[u0,i,E-o-.1],[u1,i,E-o-.1],[u0,w,E-o-.1],[u1,w,E-o-.1],[u0,x,E-.1],[u1,x,E-.1],[u0,x,E+.1],[u1,x,E+.1],[u0,i,E+.1],[u1,i,E+.1]])};

// Schip (BAG: koorkant u -24,6, voorgevel u 27,97, langsmuren v -4,29 en 4,29, 8,58 m breed): zadeldak van 45° (3D BAG 45,1 en
// 45,6°), nok NAP +71,28 (AHN 71,2..71,3, 3D BAG 71,30), goot daardoor op +66,99 (AHN met overstek 66,4..66,7 een halve meter
// buiten de muur). Koorkant: schild van 0,94 per m (3D BAG 43,3°, AHN 67,5 op u -24 tot 71,2 op u -20), dus nok vanaf u -20,04.
const R=nap(71.28),NH=4.29,NE=R-NH,NU=[-24.6,27.97],KH=.94,HIP=[KH,0,NE+KH*-NU[0]];
const nave=roofed(rect(NU[0],-NH,NU[1],NH),[[0,-1,R],[0,1,R],HIP]);
// Dwarse kap aan de zuidkant van het koor (AHN: nok langs v op u -20,0 op NAP +71,2..71,7 van de zuidmuur tot de nok van het
// schip; oostschild 0,95 per m, 3D BAG 43,5°, goot op u -14,9): westschild in één vlak met het schild van het koor, puntgevel
// naar het zuiden op de BAG-zuidmuur v -7,37.
const XU=[NU[0],-14.9],XS=-7.37,RU=NU[0]+(R-NE)/KH,KX=.95;
const cross=roofed(rect(XU[0],XS,XU[1],-.5),[HIP,[-KX,0,R+KX*RU]]);
// Platte zuidelijke zijbeuk van 1921 (BAG v -7,37, AHN 63,4..63,6 van u -14,5 tot 9,6; 3D BAG 63,4..63,7 vrijwel vlak).
const aisleS=prism(rect(XU[1]-.2,XS,9.66,-NH+.3),B,nap(63.55));
const cornices=[corV(1,NU[0],NU[1],NH,NE),corV(-1,XU[1],NU[1],-NH,NE)];

// Noordelijke zijbeuk langs het voorste deel (BAG u 9,66 .. 27,5, buitenmuur v 7,47): vier dwarse zadeldaken met puntgevels
// naar het noorden, kilgoten op NAP +63,5 (AHN 63,5 op u 12,5, 18,5 en 24,5), helling 0,95 (3D BAG 45..49°); toppen AHN 64,8 /
// 66,2 / 66,3 / 64,7 en 3D BAG 65,2 / 66,6 / 66,5 / 65,1.
const EA=nap(63.5),KA=.95,VN=7.47,bayN=[[9.66,12.75],[12.75,18.5],[18.5,24.5],[24.5,27.5]];
const aisleN=[prism(rect(9.66,NH-.3,27.5,VN),B,EA),...bayN.map(([a,b])=>gableAlongV(a,b,NH-.3,VN,EA,KA))];
// Schoorsteen aan de buitenmuur tussen de derde en vierde puntgevel (foto vanaf het noordoosten; AHN 66,3 op u 11,5..12, v 6,8..7,3).
const chimney=prism(rect(11.45,6.55,12.35,7.45),nap(62),nap(66.4));
// Zuidelijke zijbeuk langs het voorste deel (BAG u 19,16 .. 27,36, buitenmuur v -7,69): twee dwarse puntgevels naar het zuiden
// (AHN-toppen 66,2..66,7 en 64,7..65,7; 3D BAG 66,44 en 64,84), kilgoot NAP +63,5.
const VS=-7.69,bayS=[[19.16,24.4],[24.4,27.36]];
const aisleS2=[prism(rect(19.16,VS,27.36,-NH+.3),B,EA),...bayS.map(([a,b])=>gableAlongV(a,b,VS,-NH+.3,EA,KA))];

// Voorgevel aan de Rijksweg: steunberen op de hoeken (AHN 67,5..68,5 boven de hoeken) met een afzaat van 45° en een pinakeltje,
// portaal (BAG u 27,97 .. 29,43, 2,4 m breed; AHN-top 64,2) onder een zadeldakje met de nok langs u.
const VF=NU[1],buttress=[];
for(const s of [1,-1]){const v0=s*NH-s*.9,v1=s*NH,lo=Math.min(v0,v1),hi=Math.max(v0,v1),r=rect(VF-.2,lo,VF+.6,hi);
  buttress.push(prism(r,B,nap(66.9)),hull([...at(r,nap(66.85)),...at(rect(VF-.2,lo,VF+.05,hi),nap(67.6))]),
    hull([...at(rect(VF-.2,lo,VF+.6,hi),nap(66.9)),[VF+.2,(lo+hi)/2,nap(68.5)]]))}
const porch=gableAlongU(VF-.3,29.43,-1.2,1.2,nap(63.1),1.0);

// Dakruiter op de nok (AHN-top NAP +74,2 boven u -12,3 .. -10,5): vierkante lantaarn van 1,4 m met een vierzijdige naald.
const DU=-11.5,DR=rect(DU-.7,-.7,DU+.7,.7);
const turret=[prism(DR,R-1.5,nap(72.9)),hull([...at(DR,nap(72.9)),[DU,0,nap(74.9)]])];

// Kloostervleugel (BAG u 9,66 .. 19,16, van de zuidelijke zijbeuk tot v -18,89, waar het pand van 1986 aansluit): zadeldak met
// de nok langs v op u 14,41, nok NAP +67,1 (AHN 67,1; 3D BAG 67,11), helling 0,765 (3D BAG 37,3 en 37,6°).
const KW=.765,WE=nap(67.1)-KW*4.75;
const wing=gableAlongV(9.66,19.16,-18.89,-NH+.3,WE,KW);
// Laag huis aan de straat (BAG u 19,16 .. 32,43, v -18,79 .. -13,79): nok langs u op v -16,29, NAP +65,45 (AHN 65,4..65,5; 3D BAG
// 65,52), helling 0,8 (3D BAG 38,9°), puntgevel naar de straat; het dak loopt tot in het dak van de kloostervleugel. Aan de
// binnenplaats een puntgeveltje met de voordeur (BAG u 19,16 .. 22,3 tot v -11,34; AHN 64,4..64,6, 3D BAG-top 64,61).
const house=gableAlongU(16.4,32.43,-18.79,-13.79,nap(65.45)-.8*2.5,.8);
const porchHouse=gableAlongV(19.16,22.3,-16.29,-11.34,nap(63.2),.96);

let solid=union([nave,cross,aisleS,...cornices,...aisleN,chimney,...aisleS2,...buttress,porch,...turret,wing,house,porchHouse]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het model-nul; spitsboog, rondboog, rond of recht,
// met een plafond dat onder 45° de muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='pointed'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const zc=(z0+z1)/2,hh=(z1-z0)/2;
  const prof=arch==='circle'?Array.from({length:16},(_,k)=>{const a=2*Math.PI*k/16;return [r*Math.cos(a),zc+hh*Math.sin(a),Math.sin(a)>0?1:0]})
    :arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]
    :arch==='pointed'?[[-r,z0,0],[r,z0,0],[r,z1-1.25*r,1],[0,z1,1],[-r,z1-1.25*r,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0],cuts=[];
// Voorgevel (foto's van de straat): hoog middenvenster boven het portaal, twee lagere spitsboogvensters ernaast, beeldnis onder
// de top, deur in het portaal.
cuts.push(opening([VF,0],E,1.5,nap(64.9),nap(68.6)),opening([VF,-2.2],E,1.2,nap(62.8),nap(66.7)),opening([VF,2.2],E,1.2,nap(62.8),nap(66.7)),
  opening([VF,0],E,.9,nap(69.0),nap(69.95),{arch:'round'}),opening([29.43,0],E,1.3,.05,nap(62.4)));
// Noordmuur van het achterste deel: zeven hoge spitsboogvensters; zuidkant: vensters in de platte zijbeuk en lichtbeuk erboven.
for(const u of [-21,-16.5,-12,-7.5,-3,1.5,6])cuts.push(opening([u,NH],N,1.0,2.2,6.3));
for(const u of [-12,-7.5,-3,1.5,6])cuts.push(opening([u,XS],S,1.0,.9,3.1),opening([u,-NH],S,.8,nap(64.2),nap(66.4)));
// Puntgevel van de dwarse kap (zuid): twee spitsboogvensters en een rond venster in de top.
cuts.push(opening([-21.9,XS],S,1.1,2.0,6.0),opening([-18.2,XS],S,1.1,2.0,6.0),opening([RU,XS],S,1.2,nap(66.9),nap(68.1),{arch:'circle'}));
// Puntgevels van de zijbeuken: rond venster met twee lancetten in de grote, een deur of een lancet in de smalle.
for(const [a,b] of [bayN[1],bayN[2]]){const c=(a+b)/2;cuts.push(opening([c,VN],N,1.2,nap(63.8),nap(65.0),{arch:'circle'}),opening([c-1.05,VN],N,.8,.9,3.2),opening([c+1.05,VN],N,.8,.9,3.2))}
cuts.push(opening([(bayN[0][0]+bayN[0][1])/2,VN],N,1.1,.05,2.6),opening([(bayN[3][0]+bayN[3][1])/2,VN],N,1.0,.9,3.4),opening([27.5,5.9],E,.9,.9,3.2));
{const c=(bayS[0][0]+bayS[0][1])/2;cuts.push(opening([c,VS],S,1.2,nap(63.8),nap(64.95),{arch:'circle'}),opening([c-1.05,VS],S,.8,.9,3.2),opening([c+1.05,VS],S,.8,.9,3.2))}
cuts.push(opening([(bayS[1][0]+bayS[1][1])/2,VS],S,1.3,.05,2.7,{arch:'round'}),opening([27.36,-6.0],E,.9,.9,3.2));
// Kloostervleugel en huis: rechte vensters, voordeur in het puntgeveltje.
for(const v of [-17,-14,-11])cuts.push(opening([9.66,v],W,1.0,.9,2.6,{arch:'flat'}));
cuts.push(opening([19.16,-9.5],E,1.0,.9,2.6,{arch:'flat'}),opening([20.73,-11.34],N,1.2,.05,2.4,{arch:'round'}));
for(const u of [24.8,29.2])cuts.push(opening([u,-13.79],N,1.1,.9,2.5,{arch:'flat'}));
for(const v of [-17.6,-15.0])cuts.push(opening([32.43,v],E,1.0,.9,2.5,{arch:'flat'}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de koorkant, beide langsgevels, de zijbeuken, de voorgevel en het huis aan de straat
// (AHN-DTM 59,5..60,3; de lagere hoek ten noordwesten van het koor, 59,2, valt erbuiten).
const gp=[[-25.3,-4.5],[-25.3,-2.7],[-22,5.0],[-6,5.0],[6,5.0],[18,8.3],[28.7,5.8],[30.3,0],[33.2,-16.3],[24,-12.5],[-4,-8.2],[-19.5,-8.2]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Onze-Lieve-Vrouw Onbevlekt Ontvangenkerk Rijckholt',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0905100000006825'],description:'Neogotische kloosterkerk van de dominicanen in Rijckholt (Rijksweg 186, BAG-woonplaats Gronsveld; kapel 1882, uitgebreid 1903, zijbeuken 1921): langgerekt schip zonder toren onder een zadeldak van 45° met dakruiter, schild en dwarse kap aan de koorkant, topgevel met steunberen, vensters en portaal aan de Rijksweg, zijbeuken met puntgevels langs het voorste deel en een platte zuidbeuk, met de overgebleven kloostervleugel en het lage huis aan de straat; oorsprong op de nok van het schip, X-as langs de nok van het koor (west) naar de voorgevel (oost).',realWorld:{groundNapM:G,naveRidgeNapM:71.28,naveEaveNapM:+(G+NE).toFixed(2),naveRoofSlopeDeg:45,naveM:[52.6,8.58],aisleValleyNapM:63.5,aisleGablePeaksNapM:[65.05,66.25,66.35,64.9],turretTopNapM:74.9,turretTopAhnNapM:74.2,conventWingRidgeNapM:67.1,houseRidgeNapM:65.45,built:'1882 (kapel), 1903 (uitbreiding), 1921 (zijbeuken)'},sources:['https://nl.wikipedia.org/wiki/Onze-Lieve-Vrouw_Onbevlekt_Ontvangenkerk_(Rijckholt)','https://commons.wikimedia.org/wiki/File:Westgevel_aan_de_Rijksweg_186_-_Rijckholt_-_20186842_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Rijckholt-Rijksweg_186_(3).JPG','https://commons.wikimedia.org/wiki/File:Rijckholt-Rijksweg_186_(4).JPG','https://commons.wikimedia.org/wiki/File:Rijckholt-Rijksweg_186_(13).jpg','https://www.openstreetmap.org/way/274881695','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0905100000006825','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
