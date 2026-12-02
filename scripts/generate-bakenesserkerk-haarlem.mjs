import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "bakenesserkerk-haarlem";
const origin = [104248,488449];
const angle = 20.50*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.29;
const base = -.5;
const z = (nap) => nap-groundNap;

function loft(foot,low,top,high) {
  return hull([...ring3(foot,z(low)),...ring3(top,z(high))]);
}

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(50)));
}

function faceProfile([u,v],[nx,ny],profile,d) {
  return profile.map(([w,h]) => [u+d*nx-w*ny,v+d*ny+w*nx,z(h)]);
}

function niche(point,normal,width,sill,head,depth,rise=0) {
  const half=width/2;
  const profile=[[-half,sill],[half,sill]];
  if(rise) {
    for(let i=0;i<=12;i++) {
      const t=i*Math.PI/12;
      profile.push([half*Math.cos(t),head-rise+rise*Math.pow(Math.sin(t),.89)]);
    }
  } else {
    profile.push([half,head],[-half,head]);
  }
  return hull([
    ...faceProfile(point,normal,profile,-.14),
    ...faceProfile(point,normal,profile.map(([w,h])=>[w,h>sill?h-1.42*(depth+.14):h]),depth),
  ]);
}

function roundNiche(point,normal,radius,height,depth) {
  const profile=Array.from({length:24},(_,i) => {
    const a=2*Math.PI*i/24;
    return [radius*Math.cos(a),height+radius*Math.sin(a)];
  });
  return hull([
    ...faceProfile(point,normal,profile,-.14),
    ...faceProfile(point,normal,profile.map(([w,h])=>[.97*w,h-1.42*(depth+.14)]),depth),
  ]);
}

// De hoge zuidbeuk, de verspringende noordbeuk en de veelhoekige koorsluiting.
const southPlanes=[[-.005,1.605,16.616],[.010,-1.577,19.537]];
const southNave=roofed([[-14.66,-4.15],[17.05,-4.02],[16.97,6.29],[-14.16,6.39]],southPlanes);
const choirOutline=[
  [14.37,-4.06],[17.03,-4.05],[18.83,-2.58],[19.79,-.91],[20.22,.57],
  [20.17,2.37],[19.18,4.63],[17.66,6.10],[14.38,6.31],
];
const choir=union([
  loft(choirOutline,groundNap+base,choirOutline,9.78),
  hull([...ring3(choirOutline,z(9.75)),[15.33,.97,z(18.14)]]),
]);
const northPlanes=[[-.009,1.668,-1.787],[-.002,-1.425,29.793]];
const northNave=roofed([
  [-18.48,6.12],[17.60,6.12],[15.53,15.64],[-18.53,15.26],
],northPlanes);
const northGable=roofed([[17.27,6.78],[17.65,6.75],[15.60,15.66],[15.20,15.66]],[
  [-.009,1.668,-1.52],[-.002,-1.425,30.05],
]);
const northGableCrest=loft(rect(16.34,9.98,16.62,10.48),14.40,
  rect(16.35,9.99,16.61,10.47),16.01);
const gutter=roofed(rect(-14.35,5.92,16.98,6.90),[[-.007,.028,9.655]]);

// Lagere bouwdelen rond de toren en de zuidelijke sacristie.
const serviceRooms=[
  roofed([[-21.59,14.55],[-20.16,5.95],[-18.30,6.14],[-18.35,15.22],[-21.62,15.12]],
    [[1.948,.333,44.188],[-2.025,-.340,-24.531]]),
  roofed([[-19.32,6.10],[-15.83,6.18],[-15.85,13.50],[-19.36,13.59]],
    [[.009,.054,9.434]]),
  roofed(rect(-18.15,3.55,-13.02,6.28),[[.010,-.002,8.77]]),
  roofed([[-18.88,-3.30],[-18.73,-5.13],[-15.33,-4.83],[-15.08,-2.72],[-17.13,-2.58]],
    [[1.01,.05,21.78],[-.094,-.054,3.26]]),
  roofed([[-1.42,-6.04],[-1.14,-9.20],[8.65,-8.17],[7.42,-3.88],[-1.46,-3.91]],
    [[-.110,1.046,13.87],[.095,-1.099,-.756],[-1.038,-.334,10.554],[1.056,.096,6.292]]),
];
function pier(u,v,nx,ny,w,d,top) {
  function foot(projection,half) {
    return [[-.31,-half],[projection,-half],[projection,half],[-.31,half]]
      .map(([n,t])=>[u+n*nx-t*ny,v+n*ny+t*nx]);
  }
  return hull([...ring3(foot(d,w/2),base),...ring3(foot(d*.52,w*.48),z(top-.40)),
    ...ring3(foot(.08,w*.43),z(top+.36))]);
}
const northButtresses=[-11.28,-8.25,-5.21,-2.04,4.26,8.29,12.13].map(u=>
  pier(u,15.52+.011*u,0,1,.76,.36,7.19));
const choirButtresses=[
  [16.97,-4.07,0,-1,.86,.54],[18.81,-2.57,.63,-.78,.77,.71],
  [20.16,.13,.98,-.19,.86,1.09],[20.12,2.84,.93,.36,.83,.97],
  [19.10,4.70,.68,.73,.75,1.03],[17.68,6.06,.40,.917,.75,.49],
].map(([u,v,nx,ny,w,d])=>pier(u,v,nx,ny,w,d,9.20));
const southButtresses=[-11.0,-6.62,-2.00,10.20,16.43].map(u=>
  pier(u,-4.08,0,-1,.62,.40,9.10));

// De bakstenen torenromp en de zandstenen vierkante galerij.
const tx=-15.43,ty=.62;
const brickShaft=loft(rect(-18.28,-2.99,-11.82,4.10),groundNap+base,
  rect(-18.11,-2.68,-12.07,3.91),26.54);
const brickBelt=loft(rect(-18.15,-2.81,-12.00,3.98),12.45,
  rect(-18.30,-2.97,-11.82,4.11),12.91);
const stoneCornice=loft(rect(-18.095,-2.665,-12.09,3.89),25.98,
  rect(-18.51,-3.09,-11.66,4.34),26.79);
const parapet=loft(rect(-18.45,-3.01,-11.74,4.26),26.73,
  rect(-18.34,-2.94,-11.85,4.16),29.00);
const parapetCap=loft(rect(-18.29,-2.90,-11.89,4.12),28.82,
  rect(-18.38,-2.99,-11.80,4.21),29.12);

function octagon(u,v,radius) {
  return Array.from({length:8},(_,i)=>{
    const a=(i+.5)*Math.PI/4;
    return [u+radius*Math.cos(a),v+radius*Math.sin(a)];
  });
}
function taper(radius,bottom,topRadius,top) {
  return loft(octagon(tx,ty,radius),bottom,octagon(tx,ty,topRadius),top);
}
const stoneCore=taper(2.84,28.32,2.46,38.38);
const clockBand=taper(2.48,34.72,2.70,35.25).add(taper(2.67,35.24,2.43,35.80));
const upperBand=taper(2.42,37.66,2.66,38.31).add(taper(2.65,38.30,2.40,38.62));
const upperRail=taper(2.53,38.22,2.25,39.59);
const drum=taper(1.47,39.11,1.30,41.72);
const drumLip=taper(1.26,41.07,1.62,41.82);
const lowerPinnacles=[[-2.50,-2.59],[-2.50,2.59],[2.50,-2.59],[2.50,2.59]].map(([u,v])=>{
  const x=tx+u,y=ty+v;
  return union([
    loft(rect(x-.42,y-.42,x+.42,y+.42),28.51,rect(x-.39,y-.39,x+.39,y+.39),33.28),
    hull([...ring3(rect(x-.386,y-.386,x+.386,y+.386),z(33.25)),[x,y,z(34.84)]]),
  ]);
});
const upperPinnacles=[Math.PI/4,3*Math.PI/4,5*Math.PI/4,7*Math.PI/4].map(a=>{
  const x=tx+1.80*Math.cos(a),y=ty+1.80*Math.sin(a);
  return union([
    loft(rect(x-.40,y-.40,x+.40,y+.40),38.28,rect(x-.36,y-.36,x+.36,y+.36),40.52),
    hull([...ring3(rect(x-.36,y-.36,x+.36,y+.36),z(40.51)),[x,y,z(41.55)]]),
  ]);
});

// De open loden kroon bestaat uit acht gekromde ribben met echte doorkijk.
const crownProfile=[[41.35,.73],[42.42,1.67],[42.96,1.65],[43.57,1.23],[44.17,.73],[44.88,.17]];
const crownRibs=Array.from({length:8},(_,i)=>{
  const a=(i+.5)*Math.PI/4;
  const nx=Math.cos(a),ny=Math.sin(a);
  function slice([height,radius]) {
    const halfWidth=.45,halfDepth=.45;
    return [[-halfDepth,-halfWidth],[halfDepth,-halfWidth],[halfDepth,halfWidth],[-halfDepth,halfWidth]]
      .map(([d,w])=>[tx+(radius+d)*nx-w*ny,ty+(radius+d)*ny+w*nx,z(height)]);
  }
  return union(crownProfile.slice(1).map((current,j)=>hull([
    ...slice(crownProfile[j]),...slice(current),
  ])));
});
const crownTip=taper(.48,44.77,.52,45.10).add(taper(.49,45.08,.21,46.13));

const towerFaces=[
  [[-18.16,.65],[1,0]],[[-12.02,.65],[-1,0]],
  [[tx,-2.80],[0,1]],[[tx,3.96],[0,-1]],
];
const brickGalleries=towerFaces.flatMap(([p,[nx,ny]])=>[-1.37,1.37].map(w=>
  niche([p[0]-w*ny,p[1]+w*nx],[nx,ny],1.24,13.74,25.30,.43,.98)));
const railingArches=towerFaces.flatMap(([p,[nx,ny]])=>[-1.98,-.67,.67,1.98].map(w=>
  niche([p[0]-.29*nx-w*ny,p[1]-.29*ny+w*nx],[nx,ny],.80,27.15,28.72,.54,.39)));
function octFace(angle,radius) {
  const x=Math.cos(angle),y=Math.sin(angle);
  return [[tx+radius*x,ty+radius*y],[-x,-y]];
}
const upperStoneOpenings=Array.from({length:8},(_,i)=>{
  const a=i*Math.PI/4;
  const [p,n]=octFace(a,2.35);
  return niche(p,n,1.16,35.89,37.85,.54,.50);
});
const lowerStoneOpenings=Array.from({length:8},(_,i)=>{
  const [p,n]=octFace(i*Math.PI/4,2.53);
  return niche(p,n,1.12,29.51,33.65,.43,.68);
});
const clocks=[0,1,2,3].map(i=>{
  const [p,n]=octFace(i*Math.PI/2,2.47);
  return roundNiche(p,n,.58,35.21,.24);
});

const churchMass=union([southNave,choir,northNave,northGable,northGableCrest,gutter,
  ...serviceRooms,...northButtresses,...southButtresses,...choirButtresses,
  brickShaft,brickBelt,stoneCornice,parapet,parapetCap,stoneCore,clockBand,upperBand,
  ...lowerPinnacles,...upperPinnacles,upperRail,drum,drumLip,...crownRibs,crownTip,
]);
const northWindows=[-12.72,-9.80,-6.65,-3.66,3.0,6.32,10.15,13.72].map(u=>
  niche([u,15.55+.01*u],[0,-1],1.57,3.78,7.43,.44,.69));
const southWindows=[-9.17,-5.06,-.45,3.23,6.47,8.82,12.15,14.70].map(u=>
  niche([u,-4.11+.004*u],[0,1],1.79,3.77,9.16,.43,.94));
const endOpenings=[
  niche([19.29,-1.78],[-.73,.68],1.58,4.09,8.42,.45,.75),
  niche([20.20,1.52],[-1,0],1.58,4.10,8.52,.47,.77),
  niche([19.69,3.46],[-.90,-.43],1.50,4.10,8.68,.46,.74),
  niche([16.76,10.60],[-.978,-.207],2.41,4.16,11.50,.47,1.26),
  roundNiche([16.72,10.45],[-.978,-.207],.78,12.65,.36),
];
const northDoorFront=roofed(rect(.23,14.79,2.18,15.69),[[0,0,5.03]]);
const doorway=niche([1.23,15.69],[0,-1],1.48,1.36,4.44,.50,.40);
const church=churchMass.add(northDoorFront).subtract(union([
  ...brickGalleries,...railingArches,...upperStoneOpenings,...lowerStoneOpenings,...clocks,
  ...northWindows,...southWindows,...endOpenings,doorway,
]));
const overhangs=downFaces(church,base);
if(church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==7 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part=>[part.volume(),part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume",church.volume(),"grenzen",church.boundingBox());
await writeLandmark({slug,base,nodes:[["building:kerk",church]],catalog:{
  name:"Bakenesserkerk",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-22,-1],[-20,2],[-22,16],[-16,17],[-12,17],[-6,17],[0,17],[8,17],
    [14,17],[18,13],[20,9],[22,6],[22,2],[22,-2],[18,-6],[13,-6],[4,-10],[-5,-6],[-10,-6]],
  replacesBuildings:["NL.IMBAG.Pand.0392100000065738"],
  description:"Bakenesserkerk in Haarlem met twee beuken, veelhoekig koor en de Bakenessertoren met achtkante zandstenen lantaarn en open loden kroon.",
  realWorld:{heightMetres:44.84,construction:"eind 15e eeuw – 17e eeuw"},
  sources:[
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/19811",
    "https://haarlem.nl/bakenessertoren-wint-lieven-de-key-penning",
    "https://stadsherstel.nl/nieuws/ontdek-de-stadsherstelmonumenten-in-haarlem/",
    "https://ipvdelft.nl/portfolio-item/aanlichting-bakenessertoren-haarlem/",
    "https://commons.wikimedia.org/wiki/Category:Bakenesserkerk",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000065738",
  ],
}});
