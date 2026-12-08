import { downFaces, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'de-mythe-goes';
const origin = [50842,391675];
const angle = 12.71*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .86;
const base = -.8125;
const h = nap => nap-groundNap;
const upperFloor = h(3.61);
const bag = ['NL.IMBAG.Pand.0664100000012658','NL.IMBAG.Pand.0664100000011010'];

// Aan de pleinzijde draait de gevel rond de zaal. Het dunne laatste
// stuk van de buitenwand is aan de binnenkant verbreed voor 1:1000.
const outerCurve = [[17.95,-38.83],[20.38,-38.63],[22.74,-38.01],[24.96,-36.99],
  [26.96,-35.61],[28.70,-33.90],[30.12,-31.91],[31.17,-29.71],[31.83,-27.37],
  [32.08,-24.94],[31.90,-22.51],[31.31,-20.14],[30.31,-17.92],[28.95,-15.90]];
const southCourt = [[9.77,-34.24],[11.89,-34.31],[13.64,-35.21],[15.53,-35.81],
  [17.47,-36.08],[19.45,-36.00],[21.38,-35.59],[23.22,-34.86],[24.90,-33.82],
  [26.38,-32.51],[27.73,-33.92],[25.98,-35.08],[24.22,-36.10],[22.24,-36.94],
  [20.07,-37.49],[17.95,-37.69]];
const schoolEdge = [[27.36,-14.22],[25.51,-12.83],[23.46,-11.76],[25.21,-7.66],
  [25.76,-7.66],[25.77,-1.25],[31.26,-1.24],[34.61,3.67],[36.93,2.84],
  [40.60,8.25],[28.45,12.49],[28.44,12.17],[25.79,12.16],[25.80,13.66],
  [5.22,13.66],[5.22,13.98],[-2.21,13.98],[-2.22,13.68],[-15.53,13.67],
  [-15.53,14.43],[-18.29,14.44],[-18.29,13.68],[-32.19,13.80],[-32.19,9.49],
  [-37.46,9.48],[-37.47,6.87],[-39.24,6.85],[-39.25,4.89],[-38.22,4.16],
  [-38.21,1.96],[-39.26,1.17],[-39.26,-.78],[-37.49,-.78],[-37.49,-3.38],
  [-32.20,-3.39],[-32.20,-7.73],[-31.09,-7.73],[-21.45,-7.63],
  [-21.46,-12.43],[-21.80,-12.92],[-5.11,-12.93]];
const outline = [...outerCurve,...schoolEdge,[-5.16,-36.80],[-2.86,-36.80],
  [-2.86,-39.60],[9.75,-39.62],...southCourt];

function roofed(outline, planes, floor=upperFloor) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-h(c)/n);
  },prism(outline,floor,h(23)));
}

const baseSkin = roofed(outline,[[0,0,4.23]],base);
const mask = prism(outline,base-.5,h(23));

// Ambachtsschool aan de Westwal, hoofdzakelijk plat gedekt, met
// het iets verhoogde voorrisaliet en drie lichtkappen.
const school = roofed([[-32.24,-8.02],[-31.09,-7.85],[-21.18,-7.87],[-21.17,-7.12],
  [8.88,-7.29],[25.92,-7.54],[26.00,14.19],[-32.55,14.61],[-32.53,-.42]],
  [[.0004,.0033,9.7407]]);
const schoolFront = roofed([[-32.70,-.34],[-24.73,-.21],[-24.87,2.31],[-21.78,2.18],
  [-21.55,4.14],[-24.75,4.94],[-24.63,6.50],[-32.72,6.64]],
  [[-.0127,.0034,10.2506]]);
const schoolPorch = roofed([[-39.44,-1.18],[-38.24,-1.33],[-37.44,-3.63],
  [-31.96,-3.66],[-32.10,9.76],[-37.73,9.71],[-39.55,7.13]],
  [[-.0026,.0009,4.3358]]);
const shellAnnex = roofed([[-21.81,-12.97],[-2.52,-12.84],[-2.15,-7.04],[-21.30,-6.8]],
  [[-.0026,-.016,4.6868]]);
const lowSchoolEast = roofed([[25.40,-1.45],[31.43,-1.46],[34.55,3.85],
  [36.92,2.68],[40.72,8.31],[28.50,12.77],[25.60,12.74]],[[.0014,-.0066,8.1013]]);
const schoolLink = roofed([[24.91,-8.31],[28.27,-8.67],[28.56,-1.30],
  [29.29,12.57],[25.60,13.04]],[[-.0193,.0019,9.3243]]);

function roofLight(x0,x1,y0,y1,nap) {
  const centre = (y0+y1)/2;
  const pitch = .58;
  return roofed(rect(x0,y0,x1,y1),[[0,pitch,nap-centre*pitch],
    [0,-pitch,nap+centre*pitch]],h(9.43));
}
const lights = [roofLight(-14.18,-5.66,1.05,5.24,11.58),
  roofLight(5.18,13.99,1.23,5.35,11.60),
  roofLight(-25.26,-22.09,-6.08,-2.62,10.83)];

const connector = roofed([[-2.80,-15.97],[9.93,-16.10],[10.45,-10.85],[8.95,-9.20],
  [8.91,-7.10],[-2.25,-7.01],[-2.17,-9.17],[-2.52,-12.73]],
  [[-.001,.003,13.51],[-.001,.160,12.655]]);
const northStageRoof = roofed([[-2.88,-16.24],[10.05,-16.19],[10.18,-13.04],[-2.61,-12.72]],
  [[.001,.1016,18.298]]);
const schoolArcLink = roofed([[9.81,-16.04],[29.24,-16.02],[26.31,-13.43],
  [25.60,-12.48],[24.07,-10.40],[17.85,-10.12],[13.04,-11.96],[10.03,-12.89]],
  [[.0002,.043,11.80]]);
const schoolArcShoulder = roofed([[11.38,-15.98],[23.92,-16.02],
  [23.49,-14.68],[14.60,-13.82],[12.10,-13.32]],[[.028,-.161,9.80]]);

// De rechthoekige toneeltoren en de rechthoek van het lagere achtertoneel.
const tower = roofed([[-2.80,-15.53],[9.89,-15.55],[9.77,-31.07],
  [9.64,-36.93],[-3.23,-36.54]],[[-.001,.001,16.88]]);
const stageDock = roofed([[-5.21,-15.46],[-2.74,-15.41],[-3.16,-36.91],[-5.29,-36.99]],
  [[.041,.001,8.68]]);
const rearStage = roofed([[-2.94,-36.42],[9.92,-36.87],[9.89,-39.81],[-3.03,-39.86]],
  [[.001,.022,14.31]]);
const rearWall = roofed([[-2.92,-38.91],[9.82,-39.05],[9.81,-39.81],[-3.02,-39.81]],
  [[.001,.011,14.94]]);

// Drie dakvlakken boven het ronde auditorium, met een lagere gebogen foyer
// aan de pleinzijde. De daksnedes volgen de PDOK-meting en de AHN-contour.
const auditorium = roofed([[9.47,-15.73],[25.63,-15.89],[26.78,-18.68],[28.49,-22.48],
  [29.86,-26.04],[27.49,-30.73],[25.13,-33.11],[23.35,-34.88],
  [19.64,-36.13],[16.77,-36.21],[14.02,-35.49],[11.75,-34.41],[9.40,-34.34]],
  [[-.124,.033,16.91],[-.058,-.234,10.166],[.041,.331,23.425]]);
const foyerInner = roofed([[25.32,-15.63],[28.98,-15.60],[30.64,-18.05],[31.48,-20.32],
  [32.32,-24.89],[31.61,-29.84],[28.79,-34.02],[27.79,-34.26],[26.32,-32.27],
  [27.58,-29.31],[29.66,-25.90],[26.55,-18.40]],[[-.010,-.005,11.38]]);
const tail = roofed([[17.75,-37.46],[19.97,-37.21],[22.31,-36.71],[24.31,-35.84],
  [26.31,-34.77],[27.47,-32.71],[28.79,-33.75],[26.98,-35.85],[24.99,-37.13],
  [22.78,-38.24],[20.34,-38.79],[17.78,-39.11]],
  [[-.010,-.005,11.28]]);

const parts = union([school,schoolFront,schoolPorch,shellAnnex,lowSchoolEast,schoolLink,
  ...lights,connector,northStageRoof,schoolArcLink,schoolArcShoulder,tower,stageDock,
  rearStage,rearWall,auditorium,foyerInner,tail]).intersect(mask);

function recess([x,y],[u,v],position,width,foot,head,depth) {
  const size = Math.hypot(u-x,v-y);
  const tx = (u-x)/size, ty = (v-y)/size;
  const r = width/2;
  const profile = [[-r,h(foot)],[r,h(foot)],[r,h(head)],[-r,h(head)]];
  return prism(profile,-depth,.8).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.30,0, x+position*tx,y+position*ty,0,1,
  ]);
}

const facade = [];
const schoolNorth = [[-2.20,13.68],[-32.19,13.80]];
const schoolEast = [[25.79,13.66],[5.26,13.66]];
for(const [face,positions] of [[schoolNorth,[2.84,6.45,10.06,21.08,24.70,27.88]],
  [schoolEast,[2.44,6.02,9.62,13.19,16.77,19.36]]]) {
  for(const u of positions) {
    facade.push(recess(...face,u,1.67,1.98,3.99,.53),
      recess(...face,u,1.79,5.72,8.32,.56));
  }
}
facade.push(recess([-39.25,4.92],[-39.26,1.10],1.90,1.72,.96,3.08,.53));
facade.push(recess([-32.19,13.80],[-32.19,9.49],1.92,2.07,5.65,8.5,.51),
  recess([-32.20,-3.39],[-32.20,-7.73],2.20,2.08,5.72,8.42,.51));
for(let i=8;i<12;i++){
  const a=outerCurve[i], b=outerCurve[i+1];
  facade.push(recess(a,b,Math.hypot(b[0]-a[0],b[1]-a[1])/2,1.42,2.30,6.56,.68));
}
facade.push(recess(outerCurve[10],outerCurve[11],1.14,1.19,7.14,9.12,.52));
const foyerEntry = [[40.60,8.25],[28.45,12.49]];
for(const u of [2.41,6.14,9.91]) facade.push(recess(...foyerEntry,u,2.55,1.20,5.94,.72));

const solid = union([baseSkin,parts]).subtract(union(facade));
const unsupported = downFaces(solid,base);
console.log('Overhang',unsupported,'verbonden delen',solid.decompose().length,'genus',solid.genus());
if(solid.decompose().length!==1 || solid.genus()!==0 || unsupported.length) {
  throw new Error('Controleer de aansluiting van oude school, toneeltoren, zaal en foyer.');
}

await writeLandmark({
  slug, base, nodes:[['building:theater',solid]], catalog:{
    name:'De Mythe (Goes)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-41.53,-2.43],[-41.53,3.20],[-41.52,8.12],[-39.42,11.84],
      [-34.47,14.63],[-28.92,16.02],[-22.85,16.29],[-16.48,16.81],[-10.17,16.05],
      [-3.61,16.21],[2.78,16.52],[9.42,16.09],[15.90,16.10],[22.51,16.07],
      [28.95,15.10],[34.64,13.09],[41.45,10.55],[42.28,7.64],[38.83,2.4],
      [35.74,-1.19],[30.76,-4.41],[28.54,-8.38],[30.40,-12.84],[33.19,-17.51],
      [34.89,-23.07],[34.53,-28.68],[31.92,-33.80],[29.54,-37.13],[24.29,-40.17],
      [18.87,-41.51],[11.23,-42.33],[4.32,-42.07],[-2.40,-42.01],[-6.94,-38.90],
      [-7.58,-33.23],[-7.62,-27.75],[-7.56,-22.15],[-7.49,-16.60],[-14.56,-15.69],
      [-22.38,-10.89],[-29.46,-10.43],[-36.54,-6.97]],
    replacesBuildings:bag,
    description:'Theater De Mythe met de expressionistische ambachtsschool aan de Westwal en de ronde zaal, toneeltoren en glazen foyer aan het Bleekveld.',
    realWorld:{
      address:'Bleekveld 1, Goes',stageAddress:'Westwal 45, Goes',
      theaterBagRegisteredYear:2001,schoolBagRegisteredYear:1929,schoolHistoricYear:1929,
      theaterOpenedYear:2004, historicArchitect:'Rothuizen', theaterArchitect:'Joost Koldeweij',
      groundNapM:groundNap, mergedBagFootprintM2:2543.90, schoolRoofNapM:9.78,
      stageRoofNapM:16.87,sourceAhn5HighestReturnNapM:17.19,
    },
    sources:[
      'https://erfgoedvangoes.nl/westwal-45/',
      'https://www.zeelandtheaters.nl/informatie/theaters/theater-de-mythe/mythologie',
      'https://www.zeelandtheaters.nl/informatie/theaters/theater-de-mythe/techniek',
      'https://www.architectenbureaukoldeweij.nl/theater-de-mythe',
      'https://ibl.nl/project/theater-de-mythe-goes/',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/c2b62b23-464d-5955-82d1-0007afd5ce29',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/a30fbb5f-6d2e-52af-b3f9-ea05d061af6b',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0664100000011010',
      'https://www.ahn.nl/ahn-viewer',
    ],
  },
});
