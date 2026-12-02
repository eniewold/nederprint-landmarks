import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='de-kapel-bloemendaal';
const origin=[102574,490910];
const angle=-86.5*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=5.43;
const base=-.52;
const nap=z=>z-groundNap;
const outline=[
  [-6.951,-6.317],[7.399,-6.263],[7.452,-3.612],[8.544,-3.609],
  [8.639,3.519],[7.429,3.564],[7.478,6.165],[-6.704,6.23],
  [-6.746,7.595],[-9.883,7.565],[-9.978,-7.548],[-6.943,-7.546],
];
const envelope=prism(outline,base,16);

function roof(bounds,planes) {
  const [x0,y0,x1,y1]=bounds;
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-nap(c)/len);
  },envelope.intersect(box(x0,y0,base-.12,x1,y1,17)));
}
const hall=roof([-10.2,-5.57,8.70,5.35],[[.002,1.39,18.42],[.002,-1.38,17.87]]);
const westEave=roof([-10.2,-7.68,8.70,-5.39],[[.004,.86,15.57]]);
const eastEave=roof([-10.2,5.20,8.70,7.70],[[.004,-.86,15.23]]);

// De noordgevel steekt aan weerszijden van het schip uit.
const north=y=>-9.930+.0063*y;
const south=y=>8.592+.0133*y;
function recess(width,sill,head,rise,depth,project) {
  const w=width/2;
  const path=[[-w,sill],[w,sill],...Array.from({length:11},(_,i)=>{
    const a=Math.PI*i/10;
    return [w*Math.cos(a),head-rise+rise*Math.sin(a)];
  })];
  const face=(depth,drop)=>path.map(([u,z])=>[...project(u,depth),nap(z===sill?z:z-drop)]);
  return hull([...face(.66,-.83),...face(-depth,depth+.13)]);
}
const door=recess(2.07,5.62,8.80,.92,.46,(u,d)=>[north(u)-d,u]);
const arcade=[-5.42,-3.18,3.07,5.31].map(y=>
  recess(1.40,5.95,8.39,.71,.30,(u,d)=>[north(y+u)-d,y+u]));
const clerestory=Array.from({length:7},(_,i)=>(i-3)*.65).map(y=>
  recess(.50,11.06,12.00,.035,.23,(u,d)=>[north(y+u)-d,y+u]));
const slit=recess(.27,14.74,15.43,.04,.16,(u,d)=>[north(u)-d,u]);
const rear=recess(1.15,5.58,7.62,.21,.27,(u,d)=>[south(u)+d,u]);

function frontMoulding(y0,y1,z,scale) {
  const outline=(depth,y0,y1)=>[[north(y0)-depth,y0],[north(y1)-depth,y1],
    [north(y1)+.26,y1],[north(y0)+.26,y0]];
  return hull([...ring3(outline(-.075,y0,y1),nap(z-.36)),
    ...ring3(outline(scale,y0,y1),nap(z)),...ring3(outline(.06,y0,y1),nap(z+.18))]);
}
const shelves=[frontMoulding(-2.51,2.51,12.12,.21),frontMoulding(-2.31,2.31,11.01,.14)];
const rooflights=[-1,1].map(side=>{
  const y=2.49*side;
  const corners=rect(-4.72,y-.43,1.8,y+.43);
  const surface=(x,y)=>nap(Math.min(.002*x+1.39*y+18.42,.002*x-1.38*y+17.87));
  return hull([...corners.map(([x,y])=>[x,y,surface(x,y)-.25]),
    ...corners.map(([x,y])=>[x,y,surface(x,y)+.14])]);
});
const chapel=union([hall,westEave,eastEave,...shelves,...rooflights])
  .subtract(union([door,...arcade,...clerestory,slit,rear]));
if(chapel.status()!=='NoError'||chapel.decompose().length!==1||chapel.genus()!==0) throw new Error('Verwacht één gesloten kapel');
const steep=downFaces(chapel,base);
if(steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug,base,nodes:[['building:kapel',chapel]],
  catalog:{
    name:'De Kapel (Bloemendaal)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-12,-5],[-12,0],[-12,6],[-5,8],[-1,8],[4,8],[10,5],[11,1],[10,-5],[6,-8],[-1,-8]],
    replacesBuildings:['NL.IMBAG.Pand.0377100000013365'],
    description:'Kapel aan de Potgieterweg met een hoog gebroken zadeldak, een rondboogportaal, vier arcadenissen en een horizontale rij bovenlichten. De lokale +X-as wijst naar de achterzijde.',
    realWorld:{naveRidgeMetresAboveNap:18.16,referenceGroundMetresAboveNap:groundNap},
    sources:[
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0377100000013365',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://dekapel-bloemendaal.nl/',
      'https://www.openmonumentendag.nl/monument/de-kapel-centrum-voor-religieuze-bezinning/',
      'https://gemeenteraad.bloemendaal.nl/Documenten/A6a-Rapport-Kerk-Visie-2022001054.pdf#page=7',
      'https://www.ilocate.nl/details/164718-huur-potgieterweg-4-2061ct',
    ],
  },
});
