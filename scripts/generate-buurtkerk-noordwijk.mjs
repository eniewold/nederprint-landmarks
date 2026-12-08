import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';
const slug='buurtkerk-noordwijk';
const origin=[89952,473184];
const angle=-5.43*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=6.26;
const base=-.93;
const relative=nap=>nap-groundNap;

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(46)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}


function archedRecess(x, y, tx, ty, ix, iy, width, sill, head, depth) {
  const radius = width / 2;
  const arch = Array.from({length: 9}, (_, i) => {
    const angle = i * Math.PI / 8;
    return [radius * Math.cos(angle), head - radius + radius * Math.sin(angle)];
  });
  return hull([[-radius,sill],[radius,sill],...arch].flatMap(([u,z], i) =>
    [-.25,depth].map(d => [x + u*tx + d*ix, y + u*ty + d*iy,
      relative(i < 2 ? z : z - 1.14*(d + .25))])));
}



const longRoof=[[.815,.008,22.211],[-.835,-.008,11.488]];
const hall=roofed([[-12.06,-16.78],[-.68,-16.13],[-.69,-6.11],[-1.07,8.36],
 [-1.06,15.64],[-3.59,15.64],[-3.58,17.00],[-12.06,17.00]],longRoof);
const front=roofed(rect(-12.11,16.35,-3.56,17.19),[[.815,.008,22.40],[-.835,-.008,11.68]]);
const eastBuilding=roofed(rect(4.09,4.87,11.57,15.65),[[1.043,.003,8.582],[-1.004,-.019,25.949]]);
const eastPorch=roofed(rect(11.45,5.50,14.12,11.64),[[-.047,.008,9.22]]);
const northWing=roofed(rect(.44,10.64,5.31,15.65),[[.013,-.944,25.603],[-.023,.954,4.073]]);
const courtyardCross=roofed(rect(-2.87,5.29,4.35,10.04),[[.017,-1.31,23.292],[-.019,1.32,6.109]]);
const courtyardPassage=roofed(rect(-1.92,4.10,5.31,5.75),[[-.001,.02,13.019]]);
const sideCross=roofed(rect(-5.71,-2.48,4.05,4.45),[[-.003,1.293,15.488],[.02,-1.274,18.418]]);
const sideWing=roofed(rect(-2.45,-6.11,4.05,-2.18),[[-.003,1.197,19.789],[.012,-1.339,9.192]]);
const southWest=roofed([[-14.45,-12.18],[-11.53,-12.18],[-8.75,-16.23],[-8.87,-17.57],
 [-11.03,-19.0],[-12.84,-19.0],[-14.46,-17.74]],[[-.805,.025,2.861],[.029,.83,26.054],[0,0,12.25]]);
const southMid=roofed([[-11.67,-12.72],[-3.77,-12.73],[-3.77,-16.23],[-4.87,-16.23],
 [-4.87,-16.80],[-8.87,-16.25],[-8.87,-17.57],[-10.89,-18.80],[-11.61,-18.48]],[[-.001,.01,9.542]]);
const southEast=roofed([[-4.04,-12.16],[-1.34,-10.16],[1.98,-10.20],[1.98,-16.52],
 [.51,-17.68],[-2.02,-17.68],[-3.21,-16.72],[-4.12,-16.28]],[[.799,.043,13.347],[-.297,1.128,29.8],[-.835,-.008,11.488]]);
const southVestibule=roofed([[1.98,-10.2],[1.86,-10.81],[.71,-9.3],[-.72,-9.31],[-.76,-12.22],[1.90,-12.45]],
 [[-.481,-.813,2.535],[0,0,11.0]]);
const cx=-10.46;
const towerFoot=rect(cx-1.6,14.33,cx+1.6,17.18);
const cap=rect(cx-1.67,14.18,cx+1.67,17.31);
const tower=prism(towerFoot,base,relative(20.37));
const towerCornice=taper(towerFoot,cap,19.95,20.44);
const towerTop=roofed(rect(cx-1.64,14.22,cx+1.64,17.27),[[1.364,.105,34.449],[-1.336,.007,8.096]],relative(20.43));
const pilasters=[];
for (const x of [-11.82,-9.06,-4.18,-1.30]){
 const faceY=x> -3.58?15.64:17.19;
 pilasters.push(taper(rect(x-.19,faceY-.22,x+.19,faceY+.18),
   rect(x-.17,faceY-.20,x+.17,faceY+.11),groundNap+base, x<-10 ? 16.30 : 12.22));
}
const topBlock=taper(rect(-7.09,16.39,-6.09,17.18),rect(-6.97,16.47,-6.23,17.07),16.33,17.58);
const entrance=taper(rect(-8.34,16.90,-5.27,17.17),rect(-8.45,16.88,-5.16,17.47),9.35,9.78);
const cuts=[archedRecess(-6.81,17.20,1,0,0,-1,2.75,6.20,9.71,.66),
  archedRecess(cx-1.6,15.99,0,1,1,0,1.22,17.28,19.82,.5),
  archedRecess(cx+1.6,15.99,0,1,-1,0,1.22,17.28,19.82,.5)];
const bellOpening=hull([[-.58,16.56],[.58,16.56],[.58,18.86],[0,19.60],[-.58,18.86]]
 .flatMap(([x,z])=>[14.06,17.45].map(y=>[cx+x,y,relative(z)])));
cuts.push(bellOpening);
const stonePanel=hull([[-.47,19.78],[.47,19.78],[.47,20.23],[-.47,20.23]]
 .flatMap(([x,z],i)=>[17.45,17.09].map(y=>[cx+x,y,relative(i<2?z:z-1.10*(17.45-y))])));
cuts.push(stonePanel);
for(const [x,hi] of [[-8.03,14.16],[-6.72,14.88],[-5.42,14.17]]){
 cuts.push(archedRecess(x,17.19,1,0,0,-1,1.07,10.19,hi,.57));
}
for(const [x,y,level] of [[-1.85,15.65,11.54],[2.65,15.65,11.85],[8.65,15.65,13.34],[10.23,15.65,13.26]]){
 cuts.push(archedRecess(x,y,1,0,0,-1,1.01,8.82,level,.50));
}
for(const y of [-12.01,-7.41,-3.87,5.80,9.80]){
 cuts.push(archedRecess(-12.06,y,0,1,1,0,1.24,8.25,12.05,.44));
}
const detailed=union([hall,front,eastBuilding,eastPorch,northWing,courtyardCross,courtyardPassage,sideCross,sideWing,
 southWest,southMid,southEast,southVestibule,tower,towerCornice,towerTop,topBlock,entrance,...pilasters]).subtract(union(cuts));
const church=new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length||church.decompose().length!==1||church.genus()!==1){
 throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}
await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
 name:'Buurtkerk (Noordwijk)',origin,xAxis,groundOffsetMetres:0,
 groundSamplePoints:[[-12.56,18.18],[-10.53,18.63],[-8.49,18.71],[-6.71,18.83],[-4.41,18.85],[-2.69,18.12],[1.35,16.77],[4.12,16.77],[7.48,16.74],[10.72,16.62]],
 replacesBuildings:['NL.IMBAG.Pand.0575100000003243'],
 description:'Rationalistische zaalkerk van Tjeerd Kuipers, met een hoekklokkentoren, drie hoge vensters aan de Hoofdstraat en meerdere lage zij- en achtervleugels.',
 realWorld:{address:'Hoofdstraat 10, Noordwijk',construction:'1899',groundNapM:groundNap,ahnTopNapM:22.06,bagFootprintM2:613.791},
 sources:['https://pkn-noordwijk.nl/algemeen/kerkgebouwen/buurtkerk/','https://gereformeerdekerken.info/2024/09/03/125-jaar-de-buurtkerk-in-noordwijk-z-h/',
  'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0118.php',
  'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0575100000003243','https://www.ahn.nl/ahn-viewer'],
}});
