// Abdij Onze Lieve Vrouw van Koningshoeven, Berkel-Enschot.
// De lokale X-as volgt het schip vanaf het dubbele torenfront naar het koor.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { Manifold, CrossSection, ccw, flag, hull, prism, rect, ring3, scale,
  toStl, union, writeLandmark } from "./efteling-kit.mjs";

const SLUG = "trappistenklooster-berkel-enschot";
const ORIGIN = [137191,394978];
const AXIS = -17.82 * Math.PI / 180;
const GROUND = 12.71;
const BASE = -.64;
const SPIRE_TIP = 60.68;
const RIDER_TIP = 55.06;
const z = nap => nap - GROUND;

// BAG-grondslag (Kadaster, CC BY 4.0). De twee hoven blijven open.
const FOOTPRINT = [
  [42.643,44.222], [42.610,59.262], [20.670,59.232], [20.650,73.482], [21.894,73.484],
  [21.890,76.193], [24.097,76.319], [26.244,76.850], [28.255,77.770], [30.061,79.046],
  [31.600,80.632], [32.820,82.477], [33.678,84.514], [34.145,86.676], [34.204,88.886],
  [33.854,91.070], [33.107,93.150], [31.988,95.057], [30.535,96.724], [28.799,98.094],
  [26.841,99.120], [24.726,99.766], [22.529,100.011], [13.032,100.019], [7.900,100.023],
  [7.895,93.725], [-42.225,93.766], [-42.219,100.326], [-45.224,100.326], [-48.552,100.327],
  [-48.570,78.326], [-47.146,78.404], [-47.109,62.329], [-47.079,49.016], [-48.731,48.926],
  [-48.590,43.183], [-48.577,42.631], [-47.020,42.691], [-46.945,12.001], [-47.978,12.045],
  [-47.995,9.058], [-44.703,9.045], [-44.708,10.304], [-40.998,10.311], [-39.805,10.313],
  [-18.307,10.354], [-18.239,-20.148], [-15.038,-20.140], [-15.013,-32.506], [-48.308,-32.579],
  [-48.625,-46.154], [-48.648,-47.108], [-47.810,-47.133], [-47.780,-46.082], [-42.151,-46.176],
  [-42.188,-39.623], [8.556,-39.324], [8.902,-39.322], [12.004,-39.304], [19.427,-39.260],
  [19.392,-54.887], [19.287,-102.317], [19.280,-105.724], [31.270,-105.775], [31.269,-102.372],
  [31.270,-101.782], [31.464,-1.976], [22.521,-2.059], [22.632,12.233], [21.419,12.315],
  [21.399,29.987], [21.381,44.194]
];
const SMALL_COURT = [
  [8.908,-31.963], [7.905,-31.972], [-8.406,-32.112], [-8.802,-19.835], [-5.417,-19.779],
  [-5.456,-5.966], [-5.160,-5.756], [-4.908,-5.496], [-4.709,-5.193], [-4.568,-4.858],
  [-4.497,-4.526], [-4.484,-4.187], [-4.530,-3.851], [-4.633,-3.527], [-4.790,-3.227],
  [-4.999,-2.958], [-5.250,-2.729], [-5.536,-2.547], [-5.429,10.355], [8.518,10.394],
  [8.412,-6.203], [19.355,-6.133], [19.347,-9.855], [19.305,-29.653], [19.300,-31.874],
  [12.093,-31.937]
];
const CLOISTER_COURT = [
  [8.574,25.865], [8.580,23.818], [2.162,23.804], [-32.158,23.726], [-32.279,77.448],
  [8.457,77.541]
];

const NAVE_ROOF = [[-.00154,1.37248,-82.38370],[.00123,-1.40217,165.94911]];
const WEST_ROOF = [[1.15960,.00549,78.20405],[-1.15337,-.00445,-18.53688]];
const SOUTH_ROOF = [[0,1.389,9.096], [0,-1.380,49.84]];
const EAST_ROOF = [[1.35772,.00547,6.49867],[-1.36069,-.00479,52.985]];
const REFECTORY_ROOF = [[1.20950,.00317,44.27465],[-1.21221,-.00655,15.05439]];
const LONG_ROOF = [[.98535,-.00164,-.26944],[-.98586,.00242,49.89030]];
const WEST_LINK_ROOF = [[.00679,-1.33341,-23.89580],[-.00592,1.36701,72.93341]];
const CHOIR_ARC = FOOTPRINT.slice(5,23);
const CHOIR_LOWER = [[9.18,77.42],[19.9,77.44],...CHOIR_ARC,[13.0,100.018],[9.18,99.99]];
const CHOIR_HIGH = [[18.71,83.072],[22.08,83.073],[25.46,85.32],[27.49,88.36],
  [27.49,90.68],[25.90,93.72],[22.59,95.89],[18.70,95.88]];
const RIDER = [1.67,89.61];
const WEST_TOWERS = [[-45.62,81.54],[-45.41,97.78]];

function clipRoof(geometry, planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },geometry);
}
function roof(plan, planes, floor=BASE) {
  return clipRoof(prism(plan,floor,z(45)),planes);
}
function loft(first, z0, last, z1) {
  return hull([...ring3(first,z(z0)),...ring3(last,z(z1))]);
}
const box=(x,y,a,b=a)=>rect(x-a,y-b,x+a,y+b);
function octagon([x,y],radius,phase=Math.PI/8) {
  return Array.from({length:8},(_,i) => {
    const a=phase+i*Math.PI/4;
    return [x+radius*Math.cos(a),y+radius*Math.sin(a)];
  });
}
function faceAt(first,last,t=.5) {
  const dx=last[0]-first[0],dy=last[1]-first[1];
  return {x:first[0]+t*dx,y:first[1]+t*dy,angle:Math.atan2(dy,dx)*180/Math.PI+90};
}
function at(face,lateral) {
  const a=face.angle*Math.PI/180;
  return {...face,x:face.x-lateral*Math.sin(a),y:face.y+lateral*Math.cos(a)};
}
function onFace(geometry,face) {
  return geometry.rotate([0,0,face.angle]).translate([face.x,face.y,0]);
}
function recess(face, outline, floor, depth, extra=.26, incline=1.28) {
  return onFace(Manifold.extrude(new CrossSection([ccw(outline)]),depth+extra)
    .transform([0,1,0,0,0,0,1,0,1,0,-incline,0,-extra,0,incline*extra,1])
    .trimByPlane([0,0,1],z(floor)),face);
}
function arch(face,width,floor,spring,peak,depth=.24,pointed=true,extra=.26) {
  const half=width/2;
  const outline=[[-half,z(floor-.02)],[half,z(floor-.02)]];
  for(let i=0;i<=10;i++) {
    const a=i*Math.PI/10;
    const rise=pointed?(1-Math.abs(Math.cos(a)))**.68:Math.sin(a);
    outline.push([half*Math.cos(a),z(spring+(peak-spring)*rise)]);
  }
  // Het lage galerijvenster krijgt een steilere bovenzijde voor de afdruk.
  const incline = peak < 17.65 ? 2.45 : 1.28;
  return recess(face,outline,floor,depth,extra,incline);
}
function oculus(face,radius,height,depth) {
  const outline=Array.from({length:28},(_,i)=>{
    const a=i*Math.PI/14;
    return [radius*Math.cos(a),z(height+radius*Math.sin(a))];
  });
  return recess(face,outline,height-radius-.02,depth);
}
function band(a,b,high,projection=.16) {
  const face=faceAt(a,b);
  const t=face.angle*Math.PI/180;
  const offset=(v,s)=>[v[0]+s*Math.cos(t),v[1]+s*Math.sin(t)];
  const plan=(edge)=>[offset(a,edge),offset(b,edge),offset(b,.49),offset(a,.49)];
  return loft(plan(.37),high-(projection+.37)*1.48,plan(-projection),high);
}

const parts=[
  prism(FOOTPRINT,BASE,z(14.03)),
  roof(rect(-46.73,83.025,20.475,96.03),NAVE_ROOF),
  roof(CHOIR_HIGH,[...NAVE_ROOF,[-1.17911,-.78652,134.5464],[-1.27655,.62357,10.45696],[-1.18771,.02836,60.74864]]),
  roof(CHOIR_LOWER,[[-.00571,.00021,22.2965]]),
  // De lage kloostergang tegen het schip en de processiegang aan de noordzijde.
  roof(rect(-43.82,77.41,13.21,83.23),[[-.00127,.23197,.79833]]),
  roof(rect(-43.98,95.93,13.14,100.15),[[0,-.230,42.22]]),
  roof(rect(-48.52,84.44,-42.14,94.97),NAVE_ROOF),
  roof(rect(-47.15,10.19,-36.52,82.96),WEST_ROOF),
  roof(rect(-37.04,18.42,-32.21,83.04),[[-.42716,-.00077,4.71114]]),
  roof(rect(-47.17,10.31,21.46,19.50),SOUTH_ROOF),
  roof(rect(-37.38,18.47,12.78,23.80),[[.00074,-.40409,28.0194]]),
  roof(rect(12.29,10.30,21.43,78.77),EAST_ROOF),
  roof(rect(8.47,19.15,12.83,79.18),[[.39539,.00109,15.3360]]),
  // Kapittelzaal uit 1929, lagere noorduitbouw, en refter aan de zuidvleugel.
  roof(rect(19.80,44.20,42.626,56.20),[[ -.00286,1.18395,-29.68969],[.00677,-1.18678,89.14913]]),
  roof(rect(20.64,55.94,42.615,59.238),[[.00035,-.00989,17.3812]]),
  roof(rect(-18.27,-20.14,-5.43,15.02),REFECTORY_ROOF),
  roof(rect(-15.033,-32.48,-8.46,-18.45),[[.00543,.00099,19.1948]]),
  roof(rect(8.51,-6.183,22.56,10.52),[[.00113,.00422,19.0441]]),
  // Lage zuidpassages en de lange dienstvleugel die bij de brouwerij eindigt.
  roof([[19.280,-105.724],[31.270,-105.775],[31.464,-1.976],[22.521,-2.059],[19.80,-6.02],
    [19.367,-9.86],[19.427,-39.26],[19.287,-102.317]], [...LONG_ROOF,[0,-1.34,16.80]]),
  roof([[-48.312,-32.58],[-15.04,-32.49],[19.427,-32.23],[25.42,-36.02],[20.26,-39.28],
    [-42.18,-39.63],[-42.18,-46.17],[-48.615,-46.16]],WEST_LINK_ROOF),
  roof(rect(-48.57,-46.16,-42.16,-33.5),[[1.53107,.002,93.54303],[-1.51,-.003,-44.12]]),
  // Risaliet van de hoofdtoegang en de half-ronde uitbouw aan de kleine hof.
  roof([[-48.60,42.67],[-44.10,42.71],[-42.34,45.96],[-44.05,48.91],[-48.72,48.91]],
    [[-.07588,-2.10823,123.0274],[-.12737,2.17945,-75.84083]]),
  roof([[-6.3,-5.99],[-5.48,-5.98],[-4.86,-5.42],[-4.47,-4.55],[-4.52,-3.72],
    [-4.94,-2.98],[-5.61,-2.52],[-6.31,-2.52]],[[-.95,0,17.76],[.7,0,27.56]]),
];
const cuts=[];
const ornaments=[];

function row(a,b,count,levels,width,depth=.23) {
  for (let i=0;i<count;i++) {
    const face=faceAt(a,b,(i+.5)/count);
    for(const [floor,spring,peak] of levels) {
      cuts.push(arch(face,width,floor,spring,peak,depth));
    }
  }
}
function pier(face,width,head,depth=.32,floor=BASE) {
  const p=rect(-depth,-width/2,.35,width/2);
  parts.push(onFace(hull([...ring3(p,floor),...ring3(p,z(head-.61)),
    ...ring3(rect(.03,-width/2,.35,width/2),z(head))]),face));
}
const ABBEY_ROWS=[[14.80,17.48,18.25],[19.02,21.15,21.90]];
row([-47.13,42.14],[-47.07,13.0],8,ABBEY_ROWS,1.51);
row([-47.11,77.44],[-47.08,49.34],8,ABBEY_ROWS,1.51);
row([-43.74,10.32],[-18.40,10.35],7,ABBEY_ROWS,1.33);
row([-5.27,10.38],[7.82,10.39],4,ABBEY_ROWS,1.35);
row([21.43,12.71],[21.38,43.56],8,ABBEY_ROWS,1.30);
row([21.37,60.12],[21.87,75.63],5,ABBEY_ROWS,1.28);
row([23.55,44.20],[41.80,44.22],5,ABBEY_ROWS,1.58);
row([42.61,44.73],[42.62,55.69],3,ABBEY_ROWS,1.55);
row([-18.26,9.89],[-18.24,-18.97],7,ABBEY_ROWS,1.50);
row([-18.15,-20.14],[-5.68,-20.14],4,ABBEY_ROWS.slice(1),1.35);
row([-5.42,-18.93],[-5.45,-6.32],3,ABBEY_ROWS,1.36);
row([19.32,-7.12],[19.31,-29.83],7,[[14.75,16.73,17.31]],1.30);
row([19.35,-39.87],[19.29,-104.73],15,[[14.73,16.73,17.30]],1.43);
row([31.30,-104.85],[31.45,-3.70],21,[[14.73,16.73,17.30]],1.45);
row([18.80,-39.26],[-41.90,-39.62],16,[[14.69,16.71,17.27]],1.37);
row([-32.21,24.51],[-32.32,76.8],13,[[14.48,16.79,17.45]],1.52);
row([-30.95,23.75],[7.95,23.81],10,[[14.48,16.85,17.48]],1.53);
row([8.63,76.72],[8.65,24.55],13,[[14.49,16.82,17.50]],1.43);
row([7.98,77.44],[-31.53,77.43],10,[[14.48,16.83,17.49]],1.42);

for(const [a,b,high] of [
  [[-47.15,42.52],[-47.03,12.66],23.53],[[-47.15,77.6],[-47.08,49.19],23.56],
  [[-43.95,10.32],[-18.6,10.34],23.41],[[21.43,12.65],[21.39,43.67],23.57],
  [[21.39,59.70],[21.39,75.93],23.61],
  [[-18.27,9.68],[-18.25,-18.83],22.32],[[22.21,44.21],[42.42,44.22],22.78],
]) ornaments.push(band(a,b,high));

const westGate=faceAt([-48.72,48.90],[-48.62,42.68]);
cuts.push(arch(westGate,2.82,13.06,17.36,18.61,.39));
cuts.push(arch(westGate,2.30,19.31,22.70,24.71,.31));
cuts.push(oculus(westGate,.58,26.12,.26));

for(const u of [-42.1,-37.4,-32.7,-28.0,-23.3,-18.6,-13.9,-9.2,-4.5,.2,4.9,9.6,14.3,19.0]) {
  const south=faceAt([u-.2,83.026],[u+.2,83.026]);
  const north=faceAt([u+.2,96.028],[u-.2,96.028]);
  for(const [face,side] of [[south,-1],[north,1]]) {
    cuts.push(arch(face,2.04,22.0,28.68,30.50,.34));
    const a=u+2.10;
    const y=face.y;
    const pilaster=side<0 ? faceAt([a-.15,y],[a+.15,y])
      : faceAt([a+.15,y],[a-.15,y]);
    pier(pilaster,.79,30.65,.32,z(17.08));
  }
}

function dormer(face, eave, peak, width=1.54, reach=1.59, inset=.17) {
  const pitch=(peak-eave)/(width/2);
  const local=roof(rect(0,-width/2,reach,width/2),[[0,pitch,peak],[0,-pitch,peak]],z(eave-1.39));
  parts.push(onFace(local,face));
  cuts.push(arch(face,.65,eave-.15,eave+.42,eave+.54,inset,false,.12));
}
for(const v of [15.3,19.5,23.5,27.7,31.8,35.9,40.0,51.2,55.6,59.9,64.0,68.2,72.3,76.2]) {
  dormer(faceAt([-45.71,v+.1],[-45.71,v-.1]),25.41,26.78);
}
for(const v of [21.2,25.3,29.4,33.5,37.6,41.7,45.8,49.9,54,58.1,62.2,66.3,70.4,74.5]) {
  dormer(faceAt([-38.25,v-.1],[-38.25,v+.1]),25.53,26.91);
  dormer(faceAt([13.73,v+.1],[13.73,v-.1]),25.68,27.06);
}
for(const v of [16.4,20.5,24.6,28.7,32.8,36.9,41.0,61.0,65.1,69.2,73.3]) {
  dormer(faceAt([20.13,v-.1],[20.13,v+.1]),25.72,27.05);
}
for(const u of [-37.6,-33.5,-29.4,-25.3,-21.2,-17.1,-13.0,-8.9,-4.8,-.7,3.4,7.5,11.6]) {
  dormer(faceAt([u+.1,17.90],[u-.1,17.90]),25.40,26.78);
}
for(const u of [-38.4,-34.2,-30,-25.8,-21.6,-3.3,.9,5.1,9.3,13.5,17.7]) {
  dormer(faceAt([u-.1,11.94],[u+.1,11.94]),25.64,27.03);
}
for(const u of [-38.6,-33.9,-29.2,-24.5,-19.8,-15.1,-10.4,-5.7,-1.0,3.7,8.4,13.1,17.8]) {
  dormer(faceAt([u-.1,84.25],[u+.1,84.25]),33.26,34.49,1.24,1.22,.13);
  dormer(faceAt([u+.1,94.82],[u-.1,94.82]),33.31,34.62,1.25,1.20,.13);
}
for (const u of [25.9,30.0,34.1,38.2]) {
  dormer(faceAt([u-.1,45.4],[u+.1,45.4]),24.23,25.87,1.63);
  dormer(faceAt([u+.1,54.95],[u-.1,54.95]),24.46,25.74,1.49);
}
for (const v of [-16.5,-12.1,-7.7,-3.3,1.1,5.5]) {
  dormer(faceAt([-16.94,v+.1],[-16.94,v-.1]),24.01,25.33,1.46);
  dormer(faceAt([-6.72,v-.1],[-6.72,v+.1]),23.97,25.37,1.48);
}

const CHOIR_CENTRE=[22.20,88.10];
for(let index=0;index<9;index++) {
  const a=(-83 + index*20.75)*Math.PI/180;
  const n=[Math.cos(a),Math.sin(a)], t=[-n[1],n[0]];
  const p=(r,s)=>[CHOIR_CENTRE[0]+r*n[0]+s*t[0],CHOIR_CENTRE[1]+r*n[1]+s*t[1]];
  const plan=[p(6.7,-1.46),p(11.71,-1.19),p(12.04,-.73),p(12.05,.73),p(11.71,1.19),p(6.7,1.46)];
  const face=faceAt(p(12.04,-.73),p(12.05,.73));
  const centre=t[0]*CHOIR_CENTRE[0]+t[1]*CHOIR_CENTRE[1];
  const radial=n[0]*CHOIR_CENTRE[0]+n[1]*CHOIR_CENTRE[1];
  const top=26.97,pitch=2.57;
  parts.push(roof(plan,[[pitch*t[0],pitch*t[1],top-pitch*centre],
    [-pitch*t[0],-pitch*t[1],top+pitch*centre],[-1.85*n[0],-1.85*n[1],top+1.85*(radial+11.85)]]));
  cuts.push(arch(face,.91,18.05,21.87,23.68,.22,true,.19));
  const pilasterFace=faceAt(p(11.67,.85),p(11.67,1.15));
  pier(pilasterFace,.47,22.07,.23);
}

function gallery(center, radius, high, floor, width, depth=.15) {
  const rim=octagon(center,radius);
  for(let i=0;i<rim.length;i++) {
    const face=faceAt(rim[i],rim[(i+1)%rim.length]);
    cuts.push(arch(face,width,floor,high-.48,high-.13,depth,true,.15));
  }
}

const westFront=faceAt([-48.52,94.84],[-48.52,84.76]);
cuts.push(oculus(westFront,3.03,29.18,.385));
cuts.push(arch(westFront,4.38,13.03,19.31,21.94,.40));
cuts.push(arch(westFront,1.37,35.16,37.25,38.19,.28));
for(const sign of [-1,1]) {
  cuts.push(arch(at(westFront,sign*1.63),1.01,34.76,35.87,36.60,.22));
  cuts.push(arch(at(westFront,sign*3.13),1.06,22.90,25.30,26.13,.22));
}
ornaments.push(band([-48.52,94.12],[-48.52,85.45],33.91,.155));

for(const center of WEST_TOWERS) {
  const [u,v]=center;
  const B=box(u,v,3.06,3.09);
  const base=box(u,v,3.02,3.07);
  parts.push(
    prism(B,BASE,z(38.62)),
    hull([...ring3(base,z(38.27)),...ring3(box(u,v,3.20,3.23),z(38.71)),...ring3(box(u,v,3.06,3.09),z(39.19))]),
    prism(box(u,v,2.88,2.88),z(38.82),z(41.55)),
    hull([...ring3(octagon(center,3.05),z(41.31)),...ring3(octagon(center,3.25),z(41.77)),
      ...ring3(octagon(center,2.30),z(44.34))]),
    loft(octagon(center,2.28),44.13,octagon(center,.225),SPIRE_TIP),
  );
  for(const first of [-1,1]) {
    for(const second of [-1,1]) {
      const pin=[u+first*2.15,v+second*2.15];
      parts.push(prism(box(...pin,.62),z(38.40),z(42.08)),
        loft(octagon(pin,.65),41.88,octagon(pin,.20),46.12));
    }
  }
  for(let i=0;i<B.length;i++) {
    const face=faceAt(B[i],B[(i+1)%B.length]);
    for(const offset of [-.88,.88]) {
      cuts.push(arch(at(face,offset),1.07,33.85,37.20,38.02,.27));
    }
    if(i===3 || (v>90&&i===2)) {
      cuts.push(arch(face,1.60,27.52,30.23,31.43,.28));
      cuts.push(arch(face,1.47,20.04,23.31,24.59,.26));
      cuts.push(arch(face,1.43,14.58,17.59,18.73,.26));
    }
  }
}
parts.push(
  prism(box(...RIDER,1.29),z(37.72),z(43.51)),
  hull([...ring3(box(...RIDER,1.28),z(43.19)),...ring3(octagon(RIDER,1.55),z(44.60)),
    ...ring3(octagon(RIDER,1.55),z(44.82))]),
  prism(octagon(RIDER,1.55),z(44.71),z(46.43)),
  hull([...ring3(octagon(RIDER,1.48),z(46.11)),...ring3(octagon(RIDER,1.65),z(46.49)),
    ...ring3(octagon(RIDER,1.01),z(48.31))]),
  loft(octagon(RIDER,.982),48.19,octagon(RIDER,.218),RIDER_TIP),
);
gallery(RIDER,1.55,46.26,44.94,.66);
for(let index=0;index<4;index++){
  const a=Math.PI/4+index*Math.PI/2;
  const pin=[RIDER[0]+1.16*Math.cos(a),RIDER[1]+1.16*Math.sin(a)];
  parts.push(hull([...ring3(octagon(pin,.23),z(45.71)),...ring3(octagon(pin,.43),z(46.43)),
    ...ring3(octagon(pin,.16),z(48.01))]));
}

// Kleine traptorens aan de uiteinden van de zuidelijke hofvleugel.
for(const [center,top] of [[[-46.46,10.66],34.53],[[20.64,10.72],33.83]]) {
  const B=box(...center,1.51);
  parts.push(prism(B,BASE,z(27.30)),
    hull([...ring3(box(...center,1.47),z(26.77)),...ring3(box(...center,1.57),z(27.14)),
      ...ring3(octagon(center,1.32),z(29.72))]),
    prism(octagon(center,1.31),z(29.54),z(31.24)),
    loft(octagon(center,1.29),31.17,octagon(center,.218),top));
  for (let i=0;i<B.length;i++) {
    const face=faceAt(B[i],B[(i+1)%B.length]);
    if(i===0 || (center[0]<0 ? i===3 : i===1)) {
      cuts.push(arch(face,1.04,23.04,25.16,26.22,.21));
      cuts.push(arch(face,1.02,18.82,20.93,22.00,.21));
    }
  }
  gallery(center,1.31,31.10,29.96,.51);
}

for(const [u,v,a,b,foot,top] of [
  [-39.17,30.10,1.57,.65,23.05,28.87],
  [15.69,16.29,1.07,1.28,24.10,29.17],
  [-15.41,15.71,.70,.70,24.53,32.63],
  [-26.06,16.73,.52,.52,25.63,28.43],
  [29.06,52.09,.57,.58,25.75,29.40],
]) {
  parts.push(loft(box(u,v,a,b),foot,box(u,v,a+.045,b+.04),top));
}

const courtVoids = [prism(SMALL_COURT,BASE-.5,z(65)),prism(CLOISTER_COURT,BASE-.5,z(65))];
const detailed=union([union(parts).subtract(union(cuts)),...ornaments]).subtract(union(courtVoids)).simplify(.0012);
// Een deel van een nis kan bij een aansluitende vleugel geheel binnen de muur liggen.
const [solid,...other] = detailed.decompose().sort((a,b)=>b.volume()-a.volume());
if(detailed.status()!=="NoError" || solid.status()!=="NoError" || solid.genus()!==2 || other.some(piece=>piece.volume()>=0)) {
  throw new Error("Abdijkerk en vleugels moeten één gesloten volume vormen.");
}
other.forEach(piece=>piece.delete());
detailed.delete();
if (!Number.isFinite(scale) || scale<=0) throw new Error("Ongeldige printschaal");

await writeLandmark({
  slug:SLUG, base:BASE, nodes:[["building:abdij",solid]],
  catalog:{
    name:"Trappistenklooster", origin:ORIGIN, xAxis:[Math.cos(AXIS),Math.sin(AXIS)], groundOffsetMetres:0,
    groundSamplePoints:[[-51,95],[-51,81],[-49,62],[-49,32],[-50,9],[-25,8],[-19.5,-8],[-20.2,-19],
      [-6.3,-25],[3,-13],[17,-26],[-25,-42],[-14,-42],[4,-42],[16,-42],[17,-58],[17,-82],[17,-99],
      [33,-99],[34,-72],[34,-42],[33,-15],[26,1],[25,19],[24,38],[45,48],[44,56],[23,65],[26,76],
      [36,87],[31,99],[16,102],[-5,102],[-25,102],[-40,102],[-30,29],[3,28],[-29,73]],
    replacesBuildings:["NL.IMBAG.Pand.0855100000382076"],
    description:"Neogotische Abdij Onze Lieve Vrouw van Koningshoeven met een dubbel torenfront, straalkapellen, de Angelusruiter en kloostervleugels rond twee open hoven.",
    realWorld:{groundNapM:GROUND,westSpiresTipNapM:SPIRE_TIP,angelusRiderTipNapM:RIDER_TIP,naveRidgeNapM:40.45},
    sources:[
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/9339",
      "https://www.archivolt.eu/nl/projecten/abdij-koningshoeven",
      "https://www.dbnl.org/tekst/sten009monu02_01/sten009monu02_01_0021.php",
      "https://commons.wikimedia.org/wiki/Category:Onze_Lieve_Vrouw_van_Koningshoeven",
      "https://www.bhic.nl/ontdekken/verhalen/abdij-koningshoeven-in-berkel-enschot",
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0855100000382076",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000382076",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    ],
  },
});

if (flag("--scale",undefined)===undefined) {
  const dir=path.join(path.resolve(flag("--out",path.join(import.meta.dirname,"../models"))),SLUG);
  const secondScale=100, factor=scale/secondScale;
  const filename=SLUG+"-1-"+secondScale+".stl";
  const {buffer}=toStl(solid.translate([0,0,-BASE]).scale([factor,factor,factor]),
    "NederPrint "+SLUG+" 1:"+secondScale+" mm Z-up");
  await writeFile(path.join(dir,filename),buffer);
  const manifestPath=path.join(dir,SLUG+".json");
  const manifest=JSON.parse(await readFile(manifestPath,"utf8"));
  manifest.printFiles=[SLUG+"-1-100.stl",SLUG+"-1-1000.stl"];
  await writeFile(manifestPath,JSON.stringify(manifest,null,2));
}
