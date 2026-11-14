import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Protestantse kerk (hervormde kerk) in Steggerda (Weststellingwerf), Steggerdaweg 35. Volgens Monumenten in Nederland:
// Fryslân een kerk uit 1739, in 1903 naar plannen van B. Rouwkema in baksteen vernieuwd tot een driezijdig gesloten
// zaalkerk met steunberen en een tweeledige toren met ingesnoerde spits; toen kwam ook de consistoriekamer erbij (BAG-
// bouwjaar 1900). Een zaalkerk onder een zadeldak van 45 graden dat over de driezijdige oostsluiting doorloopt, met tegen
// de sluiting een lagere consistoriekamer met schilddak en afgeschuinde oosthoeken. Aan de westkant een vierkante toren in
// twee geledingen met hoekpijlers, een kroonlijst en een leien spits met een flauwe voet, vier dakkapellen en een steile
// naald; in de hoeken naast de toren lage, afgeschuinde zijruimtes onder een halve tentkap (foto's Commons, RCE 20345932).
// Gebouwstelsel: u langs de as naar het oosten (-11,45 graden in RD: de langsgevels van BAG-pand 0098100000017397 lopen
// op -11,74 en -11,18 graden, de nok in de 3D BAG op -11,40), v 90 graden linksom (naar het noorden), (u, v) = (0, 0) op
// RD 201565,0, 541725,7 in de as van het schip, wat ook de oorsprong van het model is. Alle hoogtes in NAP; het maaiveld
// rond de kerk ligt op NAP +2,3 tot 2,6 (AHN dtm_05m); het model staat op NAP +2,4.
const slug='protestantse-kerk-steggerda',deg=-11.45,rad=deg*Math.PI/180,O=[201565.0,541725.7],G0=2.4,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat vanaf een gootlijn door (u0, v0) met buitennormaal (nu, nv) en goothoogte z0 met helling k naar binnen stijgt.
const eave=(u0,v0,nu,nv,z0,k)=>{const l=Math.hypot(nu,nv),a=-k*nu/l,b=-k*nv/l;return [a,b,z0-a*u0-b*v0]};
// Schip (BAG): langsmuren op v = -4,14 en 4,14 (8,3 m), van de westgevel tegen de toren tot de oostsluiting op u = 8,8.
// Dak uit de 3D BAG (LoD2.2) en het AHN: nok op NAP +11,9 (3D BAG 11,85-11,98, AHN 11,8-12,0), helling 45 graden
// (3D BAG 45,6 en 46,0), dus de goot op NAP +7,76 (AHN-gootrand 7,8-8,1). De driezijdige sluiting heeft schuine zijden
// onder 45 graden tot u = 10,95 (BAG); het dak loopt er met drie schilden van 45 graden overheen (3D BAG 42-46 graden).
const W=4.14,RIDGE=11.9,K=1,EV=RIDGE-K*W,UA=8.8,UF=10.95,VF=W-(UF-UA),UW=-9.0;
const navePlan=[[UW,-W],[UA,-W],[UF,-VF],[UF,VF],[UA,W],[UW,W]];
const nave=trim(prism(navePlan,B,RIDGE+1),[eave(0,-W,0,-1,EV,K),eave(0,W,0,1,EV,K),eave(UA,-W,1,-1,EV,K),eave(UA,W,1,1,EV,K),eave(UF,0,1,0,EV,K)]);
// Steunberen (BAG: 0,53 m breed, 0,45 m diep) op u = -8,7, -7,0, -1,9, 3,2 en 8,53 aan beide langsgevels; in het model
// 0,8 m breed en 0,5 m diep met een afzaat van 50 graden op NAP +4,6 en een tweede op 6,9 tegen de muur (foto's).
const buttress=(u,s)=>{const w=.4,y0=s*(W-.1),y1=s*(W+.5),y2=s*(W+.25);return union([prism(rect(u-w,Math.min(y0,y1),u+w,Math.max(y0,y1)),B,4.6),
  hull([[u-w,y0,4.59],[u+w,y0,4.59],[u-w,y1,4.59],[u+w,y1,4.59],[u-w,y2,4.9],[u+w,y2,4.9],[u-w,y0,4.9],[u+w,y0,4.9]]),
  prism(rect(u-w,Math.min(y0,y2),u+w,Math.max(y0,y2)),4.8,6.6),hull([[u-w,y0,6.59],[u+w,y0,6.59],[u-w,y2,6.59],[u+w,y2,6.59],[u-w,y0,6.95],[u+w,y0,6.95]])])};
const BU=[-8.65,-6.95,-1.9,3.2,8.4];
const buttresses=union(BU.flatMap(u=>[buttress(u,-1),buttress(u,1)]));
// Consistoriekamer tegen de oostsluiting (BAG, 3D BAG): u = 10,95 tot 16,09, v = -2,12 tot 2,66, oosthoeken afgeschuind
// (1 m). Schilddak met de goot op NAP +5,5 (3D BAG 5,4-5,6), langsschilden met helling 0,78 (38 graden; 3D BAG 37-38) tot
// de nok op NAP +7,37 (3D BAG 7,37-7,41, AHN 7,1-7,7), oostschild en hoekschilden onder 45 graden (3D BAG 45-47).
const CS=-2.12,CN=2.66,CE=16.09,CV=(CS+CN)/2,CEV=5.5,CK=.78;
const cons=trim(prism([[10.5,CS],[CE-1,CS],[CE,CS+1],[CE,CN-1],[CE-1,CN],[10.5,CN]],B,8),
  [eave(0,CS,0,-1,CEV,CK),eave(0,CN,0,1,CEV,CK),eave(CE,0,1,0,CEV,1),eave(CE-.5,CS+.5,1,-1,CEV,1),eave(CE-.5,CN-.5,1,1,CEV,1)]);
// Toren (BAG, 3D BAG, AHN): onderste geleding u = -12,17 tot -8,1, v = -1,9 tot 1,9, tot de band op NAP +11,3; de
// bovenste geleding (klokkenverdieping) 3,5 m in het vierkant tot NAP +14,75 (breedteverhouding 0,87 van de frontale foto).
// Kroonlijst 0,35 m uitkragend onder 45 graden tot NAP +15,25 (AHN-dakrand 15,0-15,2). Spits: een flauwe voet van 45
// graden tot NAP +15,85 op 3,0 m breedte, daarboven een vierzijdige naald tot NAP +21,7 (AHN 21,3 op 0,5 m; de makelaar
// met haan staat er niet in). Het midden van de spits ligt op u = -10,13 (3D BAG 18,6 op u = -9,9 tot -10,0).
const TU=-10.13,T0=-12.17,T1=-8.1,TW=1.9,BAND=11.3,TOP=14.75,TH=1.75,CR=2.1,CORN=15.25,SH=1.5,SZ=15.85,APEX=21.7;
const sq=(h,z)=>[[TU-h,-h,z],[TU+h,-h,z],[TU+h,h,z],[TU-h,h,z]];
const tower=union([prism(rect(T0,-TW,T1,TW),B,BAND),
  hull([[T0,-TW,BAND-.01],[T1,-TW,BAND-.01],[T1,TW,BAND-.01],[T0,TW,BAND-.01],...sq(TH,BAND+.25)]),
  prism(rect(TU-TH,-TH,TU+TH,TH),BAND,TOP),hull([...sq(TH,TOP-.01),...sq(CR,TOP+.35),...sq(CR,CORN)]),
  hull([...sq(CR,CORN-.01),...sq(SH,SZ)]),hull([...sq(SH,SZ-.01),[TU,0,APEX]])]);
// Dakkapellen op de vier zijden van de spits (foto's): 0,9 m breed, voorkant NAP +16,5 tot 17,4 met een zadeldakje tot
// 17,85, onderkant onder 45 graden de spits in.
const dormer=(a)=>hull([[-.45,1.45,16.5],[.45,1.45,16.5],[-.45,1.45,17.4],[.45,1.45,17.4],[0,1.45,17.85],
  [-.45,.8,15.85],[.45,.8,15.85],[-.45,.8,17.4],[.45,.8,17.4],[0,.8,17.85]]).rotate([0,0,a]).translate([TU,0,0]);
const dormers=union([0,90,180,270].map(dormer));
// Hoekpijlers aan de westgevel van de toren (BAG: 0,53 m vierkant op beide gevels van elke westhoek, samen een
// L-vormige pijler): 0,55 m diep, tot NAP +9,4 met afzaten op 5,2 en 7,3 (foto's), bovenaan 50 graden de muur in.
const pier=(s)=>{const p=[];const v0=s*TW;
  p.push(prism(rect(T0-.53,s>0?v0-.9:v0,T0+.01,s>0?v0:v0+.9),B,5.2),prism(rect(T0-.01,s>0?v0:v0-.53,T0+.9,s>0?v0+.53:v0),B,5.2));
  p.push(prism(rect(T0-.35,s>0?v0-.9:v0,T0+.01,s>0?v0:v0+.9),5.0,7.3),prism(rect(T0-.01,s>0?v0:v0-.35,T0+.9,s>0?v0+.35:v0),5.0,7.3));
  p.push(hull([[T0-.35,v0,7.29],[T0-.35,v0-s*.9,7.29],[T0,v0,7.29],[T0,v0-s*.9,7.29],[T0,v0,7.65],[T0,v0-s*.9,7.65]]));
  p.push(prism(rect(T0-.2,s>0?v0-.9:v0,T0+.01,s>0?v0:v0+.9),7.2,9.2),hull([[T0-.2,v0,9.19],[T0-.2,v0-s*.9,9.19],[T0,v0,9.19],[T0,v0-s*.9,9.19],[T0,v0,9.45],[T0,v0-s*.9,9.45]]));
  return union(p)};
const piers=union([pier(-1),pier(1)]);
// Zijruimtes naast de toren (BAG, 3D BAG): u = -11,13 tot de westgevel van het schip, van de toren tot de langsmuur,
// zuidwest- en noordwesthoek 0,7 m afgeschuind. Halve tentkap van 45 graden tegen toren en gevel, goot op NAP +6,7
// (3D BAG 6,5-6,75, AHN 6,7-7,3).
const SU=-11.13,SEV=6.7;
const side=(s)=>{const c=.7,p=[[SU,s*TW*.99],[SU,s*(W-c)],[SU+c,s*W],[UW+.2,s*W],[UW+.2,s*TW*.99]];
  return trim(prism(p,B,10),[eave(SU,0,-1,0,SEV,1),eave(0,s*W,0,s,SEV,1),eave(SU+c/2,s*(W-c/2),-1,s,SEV,1)])};
const sides=union([side(-1),side(1)]);
// Vensters en deuren als blinde nissen met een spitse top van 45 graden (de rondbogen zouden een overhang geven).
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const N=[0,1],S=[0,-1],E=[1,0],Wd=[-1,0],cuts=[];
// Schip (foto's): per zijde drie rondboogvensters van 1,3 m in de traveeën tussen de steunberen, NAP +3,7 tot 7,0, en
// een oculus (als nis van 0,7 m, NAP +5,6 tot 6,5) in de westelijke travee; in beide schuine zijden van de sluiting
// een hoog venster van 1,3 m.
for(const u of [-4.42,.65,5.8])cuts.push(niche(u,-W,1.3,3.7,7.0,S),niche(u,W,1.3,3.7,7.0,N));
for(const s of [-1,1])cuts.push(niche(-7.8,s*W,.7,5.6,6.5,[0,s],.3));
for(const s of [-1,1])cuts.push(niche((UA+UF)/2,s*(W+VF)/2,1.3,3.7,7.0,[1,s]));
// Consistoriekamer: deur in de noordgevel en een venster in de zuid- en oostgevel (foto's).
cuts.push(niche(12.2,CN,1.0,G0+.1,4.6,N,.35),niche(13.5,CS,.9,3.4,4.9,S,.3),niche(CE,CV,.9,3.4,4.9,E,.3));
// Zijruimtes: twee kleine vensters per kant (foto's), 0,6 m, NAP +4,0 tot 5,0.
for(const s of [-1,1])cuts.push(niche(-9.6,s*W,.6,4.0,5.0,[0,s],.3),niche(SU,s*(TW+1.0),.6,4.0,5.0,Wd,.3));
const body=union([nave,buttresses,cons,sides]).subtract(union(cuts));
// Toren (foto's): deur in de westgevel 1,8 m breed tot NAP +6,4 met de waaiervormige boog als nis; twee vensters van
// 0,6 m op NAP +9,2 tot 10,4 in de west-, noord- en zuidgevel; twee galmgaten van 0,6 m per zijde in de bovenste geleding,
// NAP +11,8 tot 13,9.
const tcuts=[niche(T0,0,1.8,G0+.1,6.4,Wd,.4)];
for(const d of [-.75,.75])tcuts.push(niche(T0,d,.6,9.2,10.4,Wd,.3),niche(TU+d,-TW,.6,9.2,10.4,S,.3),niche(TU+d,TW,.6,9.2,10.4,N,.3));
for(const d of [-.75,.75])tcuts.push(niche(TU-TH,d,.6,11.8,13.9,Wd,.3),niche(TU+TH,d,.6,11.8,13.9,E,.3),niche(TU+d,-TH,.6,11.8,13.9,S,.3),niche(TU+d,TH,.6,11.8,13.9,N,.3));
const solid=union([body,union([tower,piers]).subtract(union(tcuts)),dormers]).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels: langs beide langsmuren (buiten de steunberen), voor de toren, naast de
// zijruimtes, bij de sluiting en achter de consistoriekamer.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Protestantse kerk Steggerda',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-4.4,-5.3],[.6,-5.3],[5.8,-5.3],[-4.4,5.3],[.6,5.3],[5.8,5.3],[-13.4,0],[-11.9,-3.4],[-11.9,3.4],[10.8,-3.6],[10.8,3.6],[16.9,.27]],
  replacesBuildings:['NL.IMBAG.Pand.0098100000017397'],
  description:'Protestantse (hervormde) kerk in Steggerda, Steggerdaweg 35: zaalkerk uit 1739, in 1903 door B. Rouwkema vernieuwd, met zadeldak over de driezijdige oostsluiting, steunberen, rondboogvensters als nissen, consistoriekamer met schilddak, lage zijruimtes naast de westtoren, en een toren in twee geledingen met hoekpijlers, kroonlijst en ingesnoerde leien spits met vier dakkapellen; X langs de as naar het oosten, Y naar het noorden, oorsprong op RD 201565,0, 541725,7 in het schip op het maaiveld (NAP +2,4).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RIDGE,naveEavesNapM:+EV.toFixed(2),roofPitchDeg:45,consistoryRidgeNapM:7.37,consistoryEavesNapM:CEV,sideRoomEavesNapM:SEV,towerBandNapM:BAND,towerCorniceNapM:CORN,spireApexNapM:APEX,towerM:[+(T1-T0).toFixed(2),2*TW],belfryM:2*TH,churchM:[+(CE-T0).toFixed(2),2*W],built:1739,rebuilt:1903,architect:'B. Rouwkema',bagBouwjaar:1900},
  sources:['https://dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0145.php','https://commons.wikimedia.org/wiki/Category:Protestantse_kerk,_Steggerda','https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_met_kerktoren_en_kerkhof_-_Steggerda_-_20345932_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Steggerda,_protestantske_tsjerke.jpg','https://www.openstreetmap.org/way/282421908','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0098100000017397','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
