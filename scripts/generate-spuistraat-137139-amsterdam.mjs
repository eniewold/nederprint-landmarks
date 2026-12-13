// Magna Plaza, voormalig Hoofdpostkantoor. Maten in meters, de voorgevel
// ligt onderaan. Draai het gebouw pas bij de export naar de RD-assen.
// node scripts/generate-spuistraat-137139-amsterdam.mjs
import { box, dome, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "spuistraat-137139-amsterdam";
const base = -0.55;
const angle = 72.68;
const built = [], cuts = [];
const draw = (...items) => built.push(...items);
const rad = a => a * Math.PI / 180;
const place = (part,x,y,deg) => part.rotate([0,0,deg]).translate([x,y,0]);
const slab = (x,y,w,d,h) => ring3(rect(x-w/2,y-d/2,x+w/2,y+d/2),h);
const block = (x,y,w,d,z,h) => box(x-w/2,y-d/2,z,x+w/2,y+d/2,h);

// Buitenring BAG, inclusief de afgeschuinde hoek aan de Raadhuisstraat.
// De herhaalde verticale ribben van de drie straatgevels volgen deze ring.
const footprint = [
  [11.1042,-16.7266],[37.5294,-16.7235],[39.6745,15.7988],[37.9342,15.827],
  [37.176,15.0909],[35.3452,15.117],[34.614,15.8831],[32.7567,15.9135],
  [32.7523,15.5884],[21.5773,15.7572],[21.6006,17.3588],[19.998,17.4089],
  [19.9736,15.7808],[7.2148,15.9732],[7.2196,16.4146],[-3.1981,16.5702],
  [-3.2039,16.1285],[-21.1996,16.4433],[-21.2011,16.7707],[-21.9949,16.7735],
  [-22.537,16.2378],[-24.6112,16.2719],[-24.9077,16.722],[-26.0077,16.7896],
  [-26.016,16.346],[-26.5318,16.6565],[-27.2677,16.4165],[-30.6229,18.5965],
  [-30.6703,19.2626],[-31.3415,19.6986],[-32.1223,19.5284],[-32.4957,18.8987],
  [-36.4033,18.0467],[-36.9103,18.4836],[-37.4881,18.3579],[-37.9125,17.6798],
  [-37.6153,17.0225],[-39.7372,13.632],[-40.4584,13.6103],[-40.827,13.0219],
  [-40.6533,12.2402],[-40.1741,11.9361],[-39.3593,12.1179],[-38.4934,8.2126],
  [-39.3094,8.0314],[-39.6141,7.5541],[-36.369,-7.071],[-36.8729,-7.1883],
  [-34.4969,-16.8228],[-7.0107,-16.7653],[-7.0095,-17.4008],[-2.1081,-17.4415],
  [-1.96,-17.9096],[6.2198,-17.8256],[6.2201,-17.373],[11.1044,-17.3624],
];
const eave = 24.14;
draw(prism(footprint,base,eave));
const roofBoundary = prism(footprint,21.73,58);
function roof(points) {
  draw(hull(points).intersect(roofBoundary));
}

// Twee langskappen en een dwarskap langs de Raadhuisstraat. De nokken
// zijn gemeten in het AHN, onafhankelijk van de schuine perceelsgrens.
function pitch(x0,x1,y0,y1,ridge,z) {
  roof([...ring3(rect(x0,y0,x1,y1),22.33),
    ...ring3(rect(x0,y0,x1,y1),24.52),[x0,ridge,z],[x1,ridge,z]]);
}
pitch(-40,40,-17.17,-5.56,-11.81,30.96);
pitch(-40,40,4.52,16.91,10.63,30.77);
roof([...ring3(rect(-40.4,-12.1,-24.94,15.92),22.4),
  ...ring3(rect(-40.4,-12.1,-24.94,15.92),25.31),
  [-32.91,14.31,30.35],[-31.81,-11.9,30.35]]);
// Lagere aansluiting tegen de zijmuur van het buurpand.
roof([...slab(36.56,9.96,6.42,12.08,22.72),...slab(36.56,9.96,6.42,12.08,30.72)]);

// Drie glazen zadeldaken. Brede ribben tonen de roedeverdeling op 1:1000.
function lantern(x0,x1) {
  const panel = (a,b,extra) => hull([
    ...ring3(rect(a,-7.03,b,5.75),22.82),
    ...ring3(rect(a,-7.03,b,5.75),25.53+extra),
    ...ring3(rect(a,-1.19,b,-.19),30.91+extra),
  ]);
  draw(panel(x0,x1,0));
  const count = Math.round((x1-x0)/2.86);
  for (let k=0;k<count;k++) {
    const x=x0+(k+.5)*(x1-x0)/count;
    draw(panel(x-.47,x+.47,.52));
  }
}
lantern(-25.65,-11.78);
lantern(-5.41,9.57);
lantern(15.96,33.72);
for (const x of [-8.59,12.78]) {
  draw(block(x,-1,6.49,22.48,22.6,31.42));
  draw(block(x,1.98,6.36,13.93,31.1,32.96));
  for (let k=0;k<6;k++) {
    cuts.push(block(x,-3.78+k*2.28,4.29,1.31,32.37,33.6));
  }
}

// De lokale s-as loopt van links naar rechts langs de gevel. Positieve
// diepte gaat naar binnen. Alle bovendorpels en consoles zijn afgeschuind.
function facade([x,y],[u,v]) {
  const length=Math.hypot(u-x,v-y);
  const a=(u-x)/length, b=(v-y)/length;
  const point=(s,d,z)=>[x+a*s-b*d,y+b*s+a*d,z];
  function band(left,right,z,top,lip=.34,seat=1.04) {
    const inner=Math.min(z,top-1.28*(seat+lip)-.16);
    draw(hull([[seat,inner],[seat,top],[-lip,inner+1.28*(seat+lip)],[-lip,top]]
      .flatMap(([d,h])=>[point(left,d,h),point(right,d,h)])));
  }
  function opening(s,w,low,head,rise,depth=.61,offset=0,outer=.98) {
    const arch=Array.from({length:13},(_,k)=>{
      const t=k*Math.PI/12;
      return [s+w*.5*Math.cos(t),head-rise+rise*Math.sin(t)];
    });
    cuts.push(hull([offset-outer,depth+offset].flatMap(d=>[
      point(s-w/2,d,low),point(s+w/2,d,low),
      ...arch.map(([p,h])=>point(p,d,Math.max(low,h-1.28*(d-offset))))
    ])));
  }
  function row(n,{door=-1,attic=true,ground=true,margin=0,piers=true}={}) {
    const pitch=(length-2*margin)/n;
    const w=Math.min(3.28,pitch-.99);
    for(let i=0;i<n;i++) {
      const s=margin+(i+.5)*pitch;
      if (ground && i!==door) opening(s,Math.min(w,1.37),.37,1.95,.49,.39);
      if (ground || i===door) opening(s,w,i===door ? .11 : 2.86,8.48,1.01,i===door ? .94 : .59);
      for(const [low,head] of [[10.07,14.92],[16.29,22.1]]) {
        opening(s,w,low,head,1.07);
        band(s-w*.56,s+w*.56,low-.6,low,.26);
      }
      if (piers && i>0) {
        const c=margin+i*pitch;
        band(c-.46,c+.46,2.01,23.33,.24);
      }
      if (attic) {
        const r=Math.min(1.37,pitch*.386);
        // Dakkapel met kleine boognis en een piron op de spits.
        draw(hull([.05,3.54].flatMap(d=>[
          point(s-r,d,22.4),point(s+r,d,22.4),
          point(s-r,d,25.79),point(s+r,d,25.79),point(s,d,28.28)
        ])));
        opening(s,1.09,24.38,26.42,.51,.51,.05);
        draw(hull([.11,1.16].flatMap(d=>[-.46,.46].flatMap(t=>
          [point(s+t,d,26.01),point(s+t,d,28.38)]))));
      }
    }
    for (const [h,lip] of [[2.52,.26],[9.54,.35],[15.84,.39],[23.87,.55]]) {
      band(.04,length-.04,h-.8,h,lip);
    }
    // Blokjes onder de kroonlijst.
    for(let i=0;i<n;i++) {
      const s=margin+(i+.5)*pitch;
      band(s-.5,s+.5,21.91,23.68,.64);
    }
  }
  return {length,point,band,opening,row};
}

// Nieuwezijds Voorburgwal. Acht traveeën per vleugel, met een smallere
// maat rond de entree en lage keldervensters onder de puien.
facade([-34.49,-16.82],[-7.04,-16.77]).row(8,{margin:.24});
facade([11.12,-16.73],[37.51,-16.72]).row(8,{margin:.19});
facade([-7,-17.4],[-2.13,-17.44]).row(1,{attic:false,door:0});
facade([6.23,-17.37],[11.08,-17.36]).row(1,{attic:false,door:0});
const entry=facade([-1.96,-17.91],[6.22,-17.83]);
entry.row(3,{attic:false,ground:false,piers:false});
entry.opening(4.09,4.82,.12,4.16,1.04,.8,0,1.85);
entry.opening(4.09,4.82,6.56,8.71,1.63,.66);
entry.band(.31,7.88,14.09,15.74,.81);
// De glazen luifel wordt een verkorte, zelfdragende uitkraging.
draw(hull([...slab(2.12,-16.72,10.37,.7,1.84),
  ...slab(2.12,-18.06,12.64,2.54,5.72),
  ...slab(2.12,-18.06,12.64,2.54,6.56)]));

// Een fronton ligt vóór het dwarsdak en draagt een reeks kleine boogvelden.
function gable(x,y,w,dir,top) {
  const left=[x-w/2*dir,y],right=[x+w/2*dir,y];
  const f=facade(left,right);
  draw(hull([f.point(.47,1.14,22.64),f.point(w-.47,1.14,22.64),...[.02,4.52].flatMap(d=>[
    f.point(0,d,24.38),f.point(w,d,24.38),f.point(0,d,26.02),
    f.point(w,d,26.02),f.point(w*.5,d,top)
  ])]));
  const n=w>7?4:2;
  for(let k=0;k<n;k++) f.opening((k+.5)*w/n,1.07,24.51,26.63,.43,.45,.02);
  f.band(.03,w-.03,26.31,27.28,.34);
  f.opening(w/2,1.78,28.13,top-1.62,.81,.62,.02);
  for (const dx of [-w*.38,0,w*.38]) {
    const z=dx===0?top+1.05:28.6;
    draw(block(x+dx,y+dir*.68,1.06,1.16,24.46,z-.85));
    draw(dome([x+dx,y+dir*.68],[[.47,z-1.41],[.47,z-.67],[.46,z]],8));
  }
}
gable(2.09,-17.83,7.21,1,33.63);
gable(2.01,16.38,10.14,-1,33.19);

// Twee haaks kruisende openingen. De onderkant van de sluitstenen helt
// sterker dan 45° zodat het gewelf zonder ondersteuning sluit.
function arcade(x,y,r,z,h,deg) {
  const profile=[[-r,z],[r,z],[r,h-1.49*r],[.74*r,h-.94*r],
    [0,h],[-.74*r,h-.94*r],[-r,h-1.49*r]];
  const cut=hull([-5.24,5.24].flatMap(d=>profile.map(([u,t])=>[u,d,t])));
  for(const a of [deg,deg+90]) cuts.push(place(cut,x,y,a));
}
function collar(x,y,w,z) {
  draw(hull([...slab(x,y,w-.52,w-.44,z-1.17),...slab(x,y,w+.58,w+.66,z-.38),
    ...slab(x,y,w+.58,w+.66,z+.16)]));
}
function frontTower(x,y,tip) {
  draw(block(x,y,4.34,4.21,22.25,27.74));
  collar(x,y,4.36,27.45);
  for(const [z,h,w] of [[27.49,33.31,4.08],[33.24,38.39,3.91]]) {
    draw(block(x,y,w,w,z-.27,h));
    collar(x,y,w,h-.04);
    arcade(x,y,.82,z+.51,h-.97,0);
  }
  // Gemetselde hoekpilasters en de vier kleine naalden naast de torenhelm.
  for(const dx of [-1.54,1.54]) for(const dy of [-1.54,1.54]) {
    draw(block(x+dx,y+dy,.94,.94,24.09,39.19));
    draw(dome([x+dx,y+dy],[[.48,38.41],[.48,39.29],[.46,40.02]],8));
  }
  draw(dome([x,y],[[1.91,37.83],[1.91,38.71],[1.35,39.67],[1.27,40.33],
    [1.73,41.05],[1.79,41.79],[1.42,42.72],[.73,43.57],[.52,tip]],12));
}
frontTower(-4.58,-15.08,48.28);
frontTower(8.84,-15.08,46.38);

// Spuistraat. Het centrale trappenhuis ligt tussen twee gevelvleugels.
facade([33.04,15.59],[7.25,15.97]).row(8,{margin:.24});
facade([7.21,16.41],[-3.19,16.57]).row(3,{attic:false});
facade([-3.23,16.13],[-21.18,16.44]).row(5,{margin:.2});
facade([-21.23,16.76],[-25.98,16.79]).row(1,{attic:false,margin:.31});
facade([39.56,15.81],[33.05,15.91]).row(2,{attic:false,door:1,margin:.21});
gable(-23.56,16.66,4.76,-1,33.08);
gable(36.29,15.76,6.03,-1,32.43);
draw(block(-23.61,12.42,2.54,5.63,23.04,36.98));
draw(hull([...slab(-23.61,12.42,2.46,5.5,36.26),...slab(-23.61,12.42,2.92,5.86,36.81),
  ...slab(-23.61,12.42,2.92,5.86,37.42)]));

// Raadhuisstraat en de schuine hoek met de tweede ingang.
facade([-39.56,7.53],[-36.39,-7.03]).row(5,{margin:.12});
facade([-36.85,-7.22],[-34.52,-16.79]).row(3,{attic:false,margin:.29});
for(const [a,b,door] of [
  [[-27.24,16.39],[-30.61,18.55],false],
  [[-32.51,18.89],[-36.39,18.03],true],
  [[-37.63,17.01],[-39.71,13.64],false],
  [[-39.38,12.07],[-38.54,8.29],false],
]) facade(a,b).row(1,{attic:false,margin:.25,door:door?0:-1});
for(const [x,y] of [[-31.4,18.89],[-36.94,17.73],[-40.01,12.84],[-38.81,7.64]]) {
  draw(dome([x,y],[[.62,base],[.62,23.35],[.93,23.91],[.93,24.53],
    [.57,25.61],[.48,26.83]],8));
}
// Smalle hoekspitsen bij de twee uiteinden van het voorste dak.
for(const [x,y] of [[-33.44,-15.58],[-34.56,-11.89],[36.51,-11.77]]) {
  draw(dome([x,y],[[1.04,22.01],[1.04,29.24],[1.39,29.79],
    [1.32,30.52],[.66,32.54],[.46,33.91]],8));
}

// De grote toren staat terug ten opzichte van de afgeschuinde hoek.
// Een achthoekig paviljoen draagt de lantaarn met doorzicht in twee richtingen.
const tx=-32.31,ty=11.36;
draw(dome([tx,ty],[[6.22,22.4],[6.22,25.54],[4.77,29.35],[3.57,31.28],
  [3.23,32.53],[3.69,33.17],[3.69,33.87]],8));
draw(dome([tx,ty],[[3.12,33.36],[3.12,41.28],[3.64,42.03],[3.64,42.61],
  [2.67,43.72],[1.65,45.21],[1.53,46.18],[2.12,47.02],[2.26,48.26],
  [1.91,49.34],[1.14,50.45],[.71,51.58],[.51,55.24]],16));
arcade(tx,ty,1.08,34.49,40.86,12.28);
for(let k=0;k<8;k++) {
  const a=rad(34.78+45*k);
  const x=tx+2.85*Math.cos(a),y=ty+2.85*Math.sin(a);
  draw(dome([x,y],[[.49,33.27],[.49,42.9],[.46,43.62]],8));
}

const solid=union(built).subtract(union(cuts)).simplify(.001).rotate([0,0,angle]);
// Elke open verdieping heeft vier open zijden, samen drie onafhankelijke
// doorgangen. Zo vallen ook ongewenste gaten tussen kap en toren op.
if(solid.genus() !== 5 * 3) throw Error("Onverwachte openingen: " + solid.genus());
if(solid.status()!=="NoError" || solid.decompose().length!==1) {
  throw Error("Controleer de aansluiting van kappen en torens: "+solid.status()+
    " "+solid.decompose().map(part=>part.volume().toFixed(3)));
}
await writeLandmark({
  slug, title:"Magna Plaza",base,nodes:[["building:Hoofdpostkantoor",solid]],
  catalog:{
    name:"Magna Plaza (Amsterdam)",
    origin:[121158.08,487422.72],xAxis:[1,0],
    groundHeight:42.721,
    groundSamplePoints:[[24.495,17.833],[26.461,24.14],[22.529,11.526],[25.497,17.521]],
    replacesBuildings:["NL.IMBAG.Pand.0363100012167578"],
    description:"Het voormalige Hoofdpostkantoor aan de Nieuwezijds Voorburgwal, Raadhuisstraat en Spuistraat. De BAG-oorsprong en RD-assen zijn aangehouden. De twee open entreetorens, de hoge hoektoren, drie glaskappen en de straatgevels met boogramen zijn apart opgebouwd. Ornamenten en luifel zijn vereenvoudigd voor de print.",
    realWorld:{groundNapM:-.269,highestPointM:55.24,entranceTowersM:[48.28,46.38],frontRidgeM:30.96},
    sources:[
      "https://docs.3dbag.nl/en/copyright/",
      "https://creativecommons.org/licenses/by/4.0/",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012167578",
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/5989",
      "https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6289",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00310/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00307/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00302/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00703/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00681/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00685/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00690/equirectangular/panorama_4000.jpg",
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00697/equirectangular/panorama_4000.jpg",
    ],
    attribution:"Bewerkte grondcontour © 3DBAG by tudelft3d and 3DGI (CC BY 4.0). Eigen reconstructie met BAG, PDOK, AHN en gemeentelijke panoramafoto’s van Amsterdam."
  }
});
