// Sint-Martinuskerk, Weert. De lokale X-as loopt van de toren naar het koor.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "sint-martinuskerk-weert";
const ORIGIN = [177346,362741];
const AXIS = -7.835 * Math.PI / 180;
const GROUND = 34.31;
const BASE = -.65;
const CROWN = 108.24;
const z = (nap) => nap-GROUND;

const parts = [];
const cuts = [];
const trim = [];

function belowRoof(volume, planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },volume);
}
const roof = (plan,planes) => belowRoof(prism(plan,BASE,z(66)),planes);
const flat = (plan,top) => prism(plan,BASE,z(top));
const frustum = (lower, from, upper, to) => hull([...ring3(lower,z(from)),...ring3(upper,z(to))]);

function angularProfile(sections) {
  return union(sections.slice(1).map(([top,upper],index) => {
    const [floor,lower]=sections[index];
    return frustum(lower,floor,upper,top);
  }));
}

const around = ([u,v],a,b=a) => rect(u-a,v-b,u+a,v+b);
function octagon([u,v],radius,corner=.414214*radius) {
  return [[u+radius,v+corner],[u+corner,v+radius],[u-corner,v+radius],[u-radius,v+corner],
    [u-radius,v-corner],[u-corner,v-radius],[u+corner,v-radius],[u+radius,v-corner]];
}

function wall(a,b,t=.5) {
  const dx=b[0]-a[0], dy=b[1]-a[1], length=Math.hypot(dx,dy);
  const x=a[0]+t*dx,y=a[1]+t*dy, nx=-dy/length,ny=dx/length;
  return {x,y,nx,ny,angle:Math.atan2(ny,nx)*180/Math.PI};
}
function at(location, along=0) {
  return {...location,x:location.x-along*location.ny,y:location.y+along*location.nx};
}
function local(solid,location) {
  return solid.rotate([0,0,location.angle]).translate([location.x,location.y,0]);
}
function segment(location,width, floor, spring, tip, depth, form="pointed", extra=.30) {
  const outline=[[-width/2,z(floor-.035)],[width/2,z(floor-.035)]];
  for (let i=0;i<=12;i++) {
    const a=i*Math.PI/12;
    const rise=form==="round" ? Math.sin(a) : (1-Math.abs(Math.cos(a)))**.68;
    outline.push([width/2*Math.cos(a),z(spring+(tip-spring)*rise)]);
  }
  const pitch=1.19;
  const start=-extra;
  const recess=Manifold.extrude(new CrossSection([ccw(outline)]),depth-start)
    .transform([0,1,0,0,0,0,1,0,1,0,-pitch,0,start,0,-pitch*start,1])
    .trimByPlane([0,0,1],z(floor+.005));
  return local(recess,location);
}
function band(location,width,bottom,top,depth,inset=.025) {
  const plan=rect(-depth,-width/2,.27,width/2);
  return local(hull([
    ...ring3(rect(inset,-width/2,.27,width/2),z(bottom-1.28*(depth+inset))),
    ...ring3(plan,z(bottom)),...ring3(plan,z(top)),
  ]),location);
}
function buttress(location,width,reach,top,corner=false) {
  const plan=(w,d)=>rect(-d,-w/2,.24,w/2);
  const depth=corner ? reach*.78 : reach*.89;
  return local(angularProfile([
    [GROUND+BASE,plan(width,reach)],
    [top-4.1,plan(width,reach)],
    [top-3.0,plan(width,depth)],
    [top-1.36,plan(width*.90,depth)],
    [top,plan(width*.76,.14)],
  ]),location);
}
function faceWindow(location,width,low,spring,high,depth=.34) {
  cuts.push(segment(location,width,low,spring,high,depth));
  const frameDepth=depth+.075;
  cuts.push(segment(location,width*.77,low+.09,spring-.08,high-.16,frameDepth));
}

// Gemeten dakvlakken op BAG-grondslag (Kadaster, CC BY 4.0).
const FOOTPRINT = [
  [37.507,4.208],[31.531,4.384],[31.515,4.292],[28.315,4.300],[27.916,4.758],
  [28.302,7.443],[25.339,8.191],[25.304,10.041],[27.175,10.534],[26.918,11.509],
  [25.074,11.049],[24.086,12.693],[25.433,14.075],[24.729,14.776],[23.371,13.394],
  [21.769,14.309],[22.235,16.206],[21.244,16.425],[20.768,14.529],[19.209,14.553],
  [19.241,16.452],[18.235,16.461],[18.257,14.560],[14.640,14.534],[14.634,16.434],
  [13.628,16.431],[13.652,14.532],[10.034,14.498],[10.023,16.398],[9.026,16.392],
  [9.006,14.489],[7.420,14.497],[7.424,15.664],[6.559,16.221],[5.415,16.237],
  [5.407,16.386],[4.436,16.379],[4.412,16.112],[0.951,16.119],[0.263,16.769],
  [-0.423,16.097],[-3.674,16.085],[-4.361,16.732],[-4.998,16.082],[-8.304,16.068],
  [-8.966,16.728],[-9.668,16.091],[-12.882,16.040],[-13.580,16.702],[-14.271,16.035],
  [-17.570,16.019],[-18.235,16.701],[-18.938,16.002],[-23.498,15.979],[-24.640,17.159],
  [-25.410,16.448],[-24.228,15.267],[-24.364,9.847],[-25.047,9.178],[-24.362,8.404],
  [-24.413,4.830],[-24.623,4.828],[-24.619,4.428],[-25.599,4.420],[-25.617,6.410],
  [-27.365,6.395],[-27.362,4.427],[-33.517,4.371],[-33.559,6.379],[-35.283,6.342],
  [-35.281,4.375],[-35.542,4.358],[-35.544,4.088],[-37.525,4.069],[-37.495,2.309],
  [-35.528,2.322],[-35.460,-3.746],[-37.418,-3.791],[-37.407,-5.508],[-35.427,-5.480],
  [-35.427,-5.750],[-35.146,-5.750],[-35.147,-7.760],[-33.399,-7.782],[-33.396,-7.234],
  [-31.144,-7.201],[-31.131,-5.911],[-27.236,-5.892],[-27.232,-7.810],[-25.413,-7.821],
  [-25.362,-6.275],[-24.211,-6.283],[-24.216,-6.619],[-23.996,-6.628],[-24.020,-10.692],
  [-24.649,-11.375],[-24.023,-11.993],[-24.026,-16.408],[-25.039,-17.591],[-24.246,-18.263],
  [-23.138,-16.962],[-18.678,-16.957],[-18.064,-17.620],[-17.362,-16.980],[-14.082,-16.972],
  [-13.450,-17.634],[-12.750,-17.015],[-9.558,-17.008],[-8.861,-17.661],[-8.198,-16.994],
  [-4.910,-17.021],[-4.253,-17.697],[-3.542,-17.009],[-0.258,-17.024],[0.367,-17.702],
  [1.057,-17.026],[4.571,-17.026],[4.583,-17.293],[5.578,-17.275],[5.587,-15.415],
  [9.229,-15.409],[9.244,-17.268],[10.268,-17.256],[10.229,-15.392],[13.764,-15.357],
  [13.771,-17.233],[14.479,-17.238],[14.495,-17.755],[18.663,-17.711],[18.664,-17.197],
  [19.364,-17.184],[19.361,-15.314],[20.988,-15.324],[21.467,-17.088],[22.448,-16.790],
  [21.940,-15.053],[23.480,-14.146],[24.770,-15.478],[25.058,-15.226],[36.110,-15.405],
  [36.292,-9.102],[37.283,-9.087],
];
const SOUTH_IN = [.003537,-1.555496,42.618838];
const SOUTH_WEST = [.000239,1.102053,68.683037];
const SOUTH_EAST = [-.007773,1.432838,72.091920];
const MIDDLE = [[.000121,1.557856,58.817758],[.008554,-1.469584,57.046107]];
const NORTH_IN = [-.000626,1.496364,44.429990];
const NORTH_WEST = [-.000563,-1.120907,67.959442];
const NORTH_EAST = [-.011315,-1.466737,71.390214];

const SOUTH_REAR=[
  [19.64,-15.31],[21.98,-15.05],[23.48,-14.146],[24.77,-15.478],
  [25.27,-15.20],[26.89,-10.16],[26.76,-8.81],[26.21,-6.69],
  [23.96,-5.75],[19.63,-5.05],
];
const MIDDLE_REAR=[
  [21.21,-6.02],[23.97,-5.74],[26.18,-6.42],[27.49,-5.30],
  [28.62,-5.16],[28.79,-3.74],[29.43,1.602],[27.76,1.98],
  [26.69,3.66],[27.16,4.66],[25.29,4.31],[23.87,5.25],[21.04,5.52],
];
const NORTH_REAR=[
  [19.4,4.3],[22.08,4.35],[24.68,5.54],[25.33,7.53],[25.34,8.19],
  [25.30,10.05],[25.074,11.049],[24.086,12.693],[23.371,13.394],
  [21.769,14.309],[20.76,14.53],[19.4,14.55],
];

const southHallPlan=[[-24.03,-16.94],[4.58,-17.025],[4.53,-5.17],[-24.05,-5.50]];
const northHallPlan=[[-24.37,4.82],[4.56,4.45],[4.48,16.12],[-24.21,15.98]];
const southExtension=[[4.47,-15.41],[21.28,-15.31],[21.45,-5.12],[4.44,-5.15]];
const northExtension=[[4.52,4.41],[20.98,4.35],[21.23,14.53],[7.40,14.50],[4.53,14.50]];

parts.push(
  flat(FOOTPRINT,37.92),
  roof(southHallPlan,[SOUTH_WEST,SOUTH_IN]),
  roof(southExtension,[SOUTH_EAST,SOUTH_IN]),
  roof([[-24.40,-6.62],[23.50,-5.70],[22.54,5.28],[-24.42,5.12]],MIDDLE),
  roof(northHallPlan,[NORTH_IN,NORTH_WEST]),
  roof(northExtension,[NORTH_IN,NORTH_EAST]),
  roof(SOUTH_REAR,[SOUTH_EAST,SOUTH_IN,[-1.13556,.68491,86.51947],[-1.20297,-.67161,74.5418]]),
  roof(MIDDLE_REAR,[...MIDDLE,[-1.00706,-1.01530,79.57876],[-.96535,1.07996,79.72498],[-1.43567,.10703,89.35989]]),
  roof(NORTH_REAR,[NORTH_IN,NORTH_EAST,[-.94702,-1.08974,86.54376],[-1.38440,-.19122,86.68422],[-1.09108,.91777,70.94160]]),
  roof([[3.68,-17.01],[5.58,-17.28],[5.60,-15.42],[8.65,-15.40],[4.78,-12.20]],
    [[-.38707,.97770,68.36943],SOUTH_WEST]),
  roof([[4.33,14.33],[8.26,14.09],[7.42,14.49],[7.42,15.67],[6.56,16.22],[5.42,16.23],[4.39,16.14]],
    [[-.46605,-.83641,66.26442],NORTH_EAST]),
  flat([[27.38,-14.55],[33.88,-14.62],[35.54,-12.49],[35.12,4.29],[27.94,4.55],
    [27.14,4.03],[28.88,1.08],[28.74,-3.56],[26.18,-7.0],[26.3,-9.6]],38.57),
  roof([[31.51,-9.22],[36.28,-9.29],[36.29,-9.098],[37.282,-9.087],[37.507,4.208],[31.515,4.382]],
    [[-1.416858,.012717,93.485365],[1.3748,-.025463,-2.895528]]),
  roof([[24.73,-15.24],[36.11,-15.405],[36.296,-9.21],[33.45,-9.2],[32.0,-11.76],[25.68,-11.72]],
    [[.026657,1.75301,64.59574],[1.63438,-.14361,-15.88786],[-1.83189,.01171,104.95136],[.12,-.91,24.09]]),
  flat([[14.46,-17.74],[18.66,-17.71],[18.67,-15.35],[14.44,-15.35]],40.03),
  flat([[25.98,-9.15],[28.625,-9.16],[28.59,-5.15],[26.18,-5.090]],40.28),
  flat([[25.02,4.28],[28.32,4.29],[28.32,7.46],[25.36,8.16]],40.21),
);

function outsideSide(sign,u,early) {
  const south=sign<0;
  const y=south ? (early ? -16.99 : -15.36) : (early ? 16.06 : 14.54);
  return {x:u,y,nx:0,ny:-sign,angle:south?90:-90};
}
for (const sign of [-1,1]) {
  const bays=sign<0 ? [-20.72,-15.78,-11.15,-6.60,-2.04,2.52] :
    [-21.07,-15.65,-11.26,-6.67,-2.05,2.46];
  for (const [index,u] of bays.entries()) {
    const face=outsideSide(sign,u,true);
    if (index!==0) faceWindow(face,2.48,39.46,46.86,49.05);
    else faceWindow(face,2.88,39.30,46.48,49.15);
    trim.push(band(face,2.70,39.22,39.44,.15,.125));
  }
  for (const u of [-18.14,-13.49,-8.93,-4.31,.31]) {
    const face=outsideSide(sign,u,true);
    parts.push(buttress(face,1.13,.66,sign<0?48.87:49.07));
  }
  for (const [index,u] of [7.28,12.18,16.78,19.92].entries()) {
    const face=outsideSide(sign,u,false);
    faceWindow(face,index===0?2.36:2.41,38.94,45.94,48.26,.42);
    if (sign>0 || index<2) trim.push(band(face,2.58,38.85,39.01,.108,.13));
  }
  const eastPiers = sign<0 ? [5.06,9.76,14.14,19.01,21.65] : [4.93,9.50,14.14,18.75,21.29];
  for (const u of eastPiers) {
    const face=outsideSide(sign,u,false);
    parts.push(buttress(face,1.0,1.88,49.30));
  }
}

function endFace(a,b,t,inside) {
  let face=wall(a,b,t);
  if ((inside[0]-face.x)*face.nx+(inside[1]-face.y)*face.ny < 0) face=wall(b,a,1-t);
  return face;
}
for (const [outline,side,top,pier] of [
  [SOUTH_REAR,[5,6,7],49.15,47.55],
  [MIDDLE_REAR,[2,3,4,5,6,7,8,9,10],48.47,47.89],
  [NORTH_REAR,[2,3,4,5,6,7,8,9],49.55,48.65],
]) {
  const center=outline.reduce(([a,b],[u,v])=>[a+u/outline.length,b+v/outline.length],[0,0]);
  for (const rawIndex of side) {
    const index=(rawIndex+outline.length)%outline.length;
    const next=outline[(index+1)%outline.length], point=outline[index];
    const length=Math.hypot(next[0]-point[0],next[1]-point[1]);
    if (length>=1.68) {
      const facade=endFace(point,next,.5,center);
      faceWindow(facade,Math.min(1.48,length*.64),39.49,top-2.25,top,.34);
    }
    const before=outline.at(index-1);
    const normalA=endFace(before,point,1,center), normalB=endFace(point,next,0,center);
    const angle=Math.atan2(normalA.ny+normalB.ny,normalA.nx+normalB.nx);
    parts.push(buttress({...normalA,nx:Math.cos(angle),ny:Math.sin(angle),angle:angle*180/Math.PI},.94,.83,pier,true));
  }
}

// Portalen en smalle vensters aan de twee westelijke beuken.
for (const [v,side] of [[-11.42,-1],[9.18,1]]) {
  const xWest=side<0?-24.07:-24.31;
  const a=[xWest,v+3.4], b=[xWest,v-3.4];
  const front=wall(a,b);
  faceWindow(at(front,side*3.34),2.72,37.13,46.38,49.78,.44);
  cuts.push(segment(at(front,-side*1.76),1.85,34.49,36.73,37.50,.39,"round"));


}

const serviceFront=wall([37.283,-9.087],[37.507,4.208]);
for (const along of [-5.0,-1.8,1.55,4.95]) {
  cuts.push(segment(at(serviceFront,along),1.85,36.08,38.75,39.82,.20,"round"),
    segment(at(serviceFront,along),1.53,36.08,38.51,39.33,.27,"round"));
}
for (const v of [-5.48,-.80]) {
  parts.push(hull([
    ...ring3(rect(34.85,v-.55,36.05,v+.55),z(42.15)),
    ...ring3(rect(34.86,v-.53,35.81,v+.53),z(43.83)),
    [35.34,v,z(44.43)],[35.98,v,z(44.04)],
  ]));
  cuts.push(segment(wall([35.91,v-.55],[35.91,v+.55]),.57,42.76,43.53,43.84,.12));
}
cuts.push(segment(wall([36.13,-14.69],[36.13,-12.16]),1.16,34.71,37.29,38.23,.25,"round"));

function rider(center, base, bottom, crown, radius) {
  const ring=(r)=>octagon(center,r);
  parts.push(angularProfile([
    [base-1.42,octagon([center[0]+(center[0]<0?.86:0),center[1]],radius*.37)],
    [base,ring(radius*.82)],[bottom-.7,ring(radius*.91)],[bottom,ring(radius*.95)],
    [bottom+1.64,ring(radius*.87)],[bottom+1.99,ring(radius)],
    [bottom+2.35,ring(radius*.82)],[crown,ring(.24)],
  ]));
  const walls=ring(radius*.88);
  for (let i=0;i<walls.length;i+=2) {
    cuts.push(segment(wall(walls[i],walls[(i+1)%walls.length]),radius*.68,bottom+.10,bottom+1.31,bottom+1.54,.23,"round",.10));
  }
}
rider([-23.92,9.20],54.45,58.41,64.06,1.22);
rider([-23.64,-11.36],54.05,58.25,63.66,1.18);
rider([18.70,9.02],56.38,60.09,66.13,1.14);
parts.push(angularProfile([
  [42.52,octagon([6.46,15.0],.45)],
  [43.76,octagon([6.46,15.53],.91)],[49.61,octagon([6.46,15.53],.91)],
  [53.45,octagon([6.46,15.53],.245)],
]));
cuts.push(segment(wall([4.90,16.20],[7.55,16.20]),1.55,34.50,41.43,42.72,.60,"round",.25));

function dormer(u,v,sign,roofLevel,height,width) {
  const yFront=v+sign*.71, yBack=v-sign*.49;
  const front=sign>0 ? wall([u+width/2,yFront],[u-width/2,yFront]) : wall([u-width/2,yFront],[u+width/2,yFront]);
  parts.push(hull([
    ...ring3(around([u,v-sign*.63],width*.38,.18),z(roofLevel-1.82)),
    ...ring3(rect(u-width/2,Math.min(yFront,yBack),u+width/2,Math.max(yFront,yBack)),z(roofLevel+.57)),
    [u,yFront,z(roofLevel+height)],[u,yBack,z(roofLevel+height)],
  ]));
  cuts.push(segment(front,width*.57,roofLevel-.12,roofLevel+.49,roofLevel+.65,.18,"round"));
}
dormer(-13.0,14.98,1,50.93,1.28,1.47);
dormer(15.33,14.31,1,50.33,1.28,1.47);
dormer(24.07,12.32,1,49.79,1.15,1.37);
dormer(25.28,-9.84,-1,50.67,1.13,1.29);
dormer(-13.51,-15.08,-1,51.57,1.17,1.39);
dormer(14.86,-14.83,-1,50.74,1.16,1.41);

// Kempische onderbouw, de neogotische klokgeleding en Verlaans lantaarn.
const TOWER=[-30.45,-.75];
const BODY=around(TOWER,5.075,5.06);
parts.push(
  flat(BODY,59.24),
  prism(around(TOWER,4.82,4.81),z(58.78),z(65.48)),
  prism(around(TOWER,4.39,4.41),z(64.42),z(83.23)),
  flat(rect(-25.79,-6.12,-23.78,4.65),50.2),
);

function belt(center,halfU,halfV,bottom,top,projection=.19) {
  parts.push(hull([
    ...ring3(around(center,halfU-.09,halfV-.09),z(bottom-projection*1.4-.18)),
    ...ring3(around(center,halfU+projection,halfV+projection),z(bottom)),
    ...ring3(around(center,halfU+projection,halfV+projection),z(top)),
  ]));
}
belt(TOWER,5.075,5.06,38.04,38.28,.14);
belt(TOWER,5.075,5.06,44.26,44.60,.14);
belt(TOWER,5.075,5.06,51.91,52.26,.18);
belt(TOWER,5.075,5.06,57.31,57.85,.19);
belt(TOWER,4.82,4.81,62.12,62.63,.18);
belt(TOWER,4.82,4.81,64.66,65.27,.20);
belt(TOWER,4.39,4.41,81.79,82.52,.23);
belt(TOWER,4.39,4.41,83.0,83.48,.10);

const lowerPiers=[
  [[-36.54,3.19],1.015,.876,[-35.55,3.28]],
  [[-36.40,-4.64],1.02,.867,[-35.47,-4.60]],
  [[-34.42,5.35],.864,1.02,[-34.30,4.80]],
  [[-26.49,5.35],.883,1.02,[-26.44,4.80]],
  [[-34.27,-6.73],.880,1.02,[-34.18,-6.23]],
  [[-26.33,-6.80],.916,1.02,[-26.35,-6.20]],
];
for (const [index,[center,a,b,head]] of lowerPiers.entries()) {
  const support = ([u,v],hx,hy) => {
    const innerU=index<2?.83:0, innerV=index>=2&&index<4?.81:0, upperV=index>=4?.81:0;
    return rect(u-hx,v-hy-innerV,u+hx+innerU,v+hy+upperV);
  };
  parts.push(angularProfile([
    [GROUND+BASE,support(center,a,b)],[44.29,support(center,a,b)],
    [45.64,support(center,a*.85,b*.84)],[52.17,support(center,a*.85,b*.84)],
    [53.60,support(head,a*.86,b*.82)],[59.36,support(head,a*.86,b*.82)],
    [60.53,support(head,a*.61,b*.64)],[64.66,support(head,a*.60,b*.64)],
    [65.30,support(head,a*.47,b*.44)],
  ]));
}

for (const [du,dv] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
  const center=[TOWER[0]+du*4.05,TOWER[1]+dv*4.15];
  const shifted=[center[0]+du*.21,center[1]+dv*.23];
  parts.push(angularProfile([
    [61.38,around([shifted[0]-du*.49,shifted[1]-dv*.52],.59)],
    [62.8,around(shifted,1.02)],[67.15,around(shifted,1.02)],
    [68.62,around(center,.88)],[73.35,around(center,.88)],
    [74.60,around(center,.67)],[80.36,around(center,.67)],
    [81.15,around(center,.60)],[84.56,around(center,.60)],
    [86.03,around(center,.24)],
  ]));
}

const oldFaces=BODY.map((a,i)=>wall(a,BODY[(i+1)%BODY.length]));
const oldWest=oldFaces[3];
cuts.push(segment(oldWest,3.62,34.36,37.94,39.62,.54,"round",.18),
          segment(oldWest,2.72,34.37,37.86,39.16,.83,"round",.18));
faceWindow(oldWest,3.70,43.94,47.94,50.84,.43);
trim.push(band(oldWest,3.75,43.66,43.95,.22,.11));
trim.push(band(oldWest,1.43,40.31,42.38,.22,.14));
cuts.push(segment(oldWest,1.10,40.61,41.14,42.04,.10,"pointed",.29));

for (let index=0;index<4;index++) {
  const square=around(TOWER,4.82,4.81);
  const a=square[index], b=square[(index+1)%square.length];
  const facade=wall(a,b);
  for (const offset of [-2.49,-1.24,0,1.24,2.49]) {
    cuts.push(segment(at(facade,offset),.97,52.47,60.05,61.37,.20,"round",.77));
  }
  const bellStage=around(TOWER,4.39,4.41);
  const bellFace=wall(bellStage[index],bellStage[(index+1)%bellStage.length]);
  for (const offset of [-2.1,0,2.10]) {
    cuts.push(segment(at(bellFace,offset),offset===0?1.46:1.04,67.38,78.95,80.03,.32,"round"));
  }
  for (const offset of [-2.9,-2.14,-1.38,-.62,.14,.90,1.66,2.42,3.18]) {
    cuts.push(segment(at(bellFace,offset),.48,65.42,66.87,67.20,.20,"round"));
  }
  const dialOutline=(depth,height,radius) => Array.from({length:20},(_,tick)=>{
    const a=tick*Math.PI/10;
    return [depth,radius*Math.cos(a),z(height+radius*Math.sin(a))];
  });
  const dial = hull([
    ...dialOutline(.52,74.98,1.05),
    ...dialOutline(-.16,75.81,1.17),
  ]);
  trim.push(local(dial,bellFace));
}

const LANTERN=[-30.27,-.92];
const lanternRing=(radius)=>octagon(LANTERN,radius,radius*.742);
const lanternWall=lanternRing(3.47);
parts.push(
  prism(lanternWall,z(83.15),z(101.02)),
  hull([
    ...ring3(lanternRing(3.37),z(100.48)),...ring3(lanternRing(3.78),z(101.14)),
    ...ring3(lanternRing(3.51),z(101.93)),...ring3(lanternRing(2.42),z(102.82)),
  ]),
  angularProfile([
    [102.58,octagon(LANTERN,2.39)],[103.17,octagon(LANTERN,2.05)],
    [103.64,octagon(LANTERN,1.30)],[104.24,octagon(LANTERN,1.09)],
    [104.82,octagon(LANTERN,.64)],[105.07,octagon(LANTERN,.70)],
    [105.66,octagon(LANTERN,.81)],[106.39,octagon(LANTERN,.71)],
    [106.88,octagon(LANTERN,.43)],[107.48,octagon(LANTERN,.43)],
    [107.79,octagon(LANTERN,.53)],[CROWN,octagon(LANTERN,.31)],
  ]),
);
for (let index=0;index<lanternWall.length;index++) {
  const face=wall(lanternWall[index],lanternWall[(index+1)%lanternWall.length]);
  // De grote lantaarnopeningen blijven diepe, draagkrachtige nissen met twee lichte stijlen.
  if (index%2===1) {
    cuts.push(segment(face,3.62,84.25,98.89,100.10,.74,"round",.33));
    for (const offset of [-.68,.67]) {
      trim.push(band(at(face,offset),.31,84.55,99.32,-.37,.74));
    }
  } else {
    const corner=at(face,0);
    parts.push(band(corner,1.03,84.48,101.89,.34,.15));
  }
}

const church=union([union(parts).subtract(union(cuts)),...trim]).simplify(.0014);
const components=church.decompose();
if (church.status()!=="NoError" || components.length!==1 || church.genus()!==0) {
  console.log(church.status(),church.genus(),JSON.stringify(components.map(piece=>[piece.volume(),piece.boundingBox()])));
  throw new Error("De hallenkerk met toren moet één gesloten volume vormen.");
}
components.forEach(piece=>piece.delete());
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:kerk",church]],
  catalog:{
    name:"Sint-Martinuskerk", origin:ORIGIN, xAxis:[Math.cos(AXIS),Math.sin(AXIS)], groundOffsetMetres:0,
    groundSamplePoints:[[-39,-1.7],[-38,-7],[-38,6],[-29,-9],[-30,8],[-23,-18.95],[-22,17.4],
      [-13,17.7],[-5,-18.45],[-5,17.9],[4,17.8],[11,-18.4],[11,17.6],[18,-18.5],[18,17.6],
      [26,-16.3],[26,14.7],[29,10.7],[34,-16.1],[38.6,-7.0]],
    replacesBuildings:["NL.IMBAG.Pand.0988100000012535"],
    description:"Laatgotische driebeukige hallenkerk met polygonale koorsluitingen, drie leien ruiters en een Kempische westtoren met klokgeleding en moderne lantaarn.",
    realWorld:{groundNapM:GROUND,centralRidgeNapM:57.95,westTowerFinialNapM:CROWN,eastRiderNapM:66.13},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/38446",
      "https://sintmartinuskerk.nl/sint-martinuskerk/",
      "https://showeerterland.nl/wp-content/uploads/2025/10/5014-henkens-weerter-martinustoren-jbw2_logo.pdf",
      "https://www.kerkgebouwen-in-limburg.nl/kerken/weert/martinus",
      "https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Weert)",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0988100000012535",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000012535",
      "https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0",
    ],
  },
});

if (flag("--scale",undefined)===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const secondScale=100, factor=scale/secondScale;
  const filename=SLUG+"-1-"+secondScale+".stl";
  const {buffer}=toStl(church.translate([0,0,-BASE]).scale([factor,factor,factor]),
    "NederPrint "+SLUG+" 1:"+secondScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[SLUG+"-1-100.stl",SLUG+"-1-1000.stl"];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
