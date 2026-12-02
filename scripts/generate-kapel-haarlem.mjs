// Vroeg-neogotische houten begraafplaatskapel van J.D. Zocher jr. in Haarlem.
import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'kapel-haarlem';
const origin = [104200, 490120];
const axis = 108 * Math.PI / 180;
const xAxis = [Math.cos(axis), Math.sin(axis)];
const groundNap = 2.11;
const base = -0.55;
const z = nap => nap - groundNap;

const outline = [[3.88,2.84],[-4.49,2.71],[-4.60,-2.10],[3.79,-2.15]];
const walls = prism(outline, base, z(6.76));
const ridge = [[-4.81,.42,z(9.23)],[4.13,.42,z(9.19)]];
const lowerEaves = [[-4.54,-2.03],[-4.43,2.65],[3.82,2.77],[3.73,-2.08]];
const outerEaves = [[-4.82,-2.45],[-4.70,3.00],[4.17,3.14],[4.07,-2.50]];
const roof = hull([
  ...ring3(lowerEaves,z(6.04)), ...ring3(outerEaves,z(6.55)), ...ridge,
]);

const edgeAt = (south,x) => south ? -2.10 - (x+4.60)*.006 : 2.71 + (x+4.49)*.0155;
const wallCorners = outline.map(([x,y])=>hull([
  ...ring3([[x-.32,y-.32],[x+.32,y-.32],[x+.32,y+.32],[x-.32,y+.32]],base),
  ...ring3([[x-.32,y-.32],[x+.32,y-.32],[x+.32,y+.32],[x-.32,y+.32]],z(6.55)),
]));
const front = (centre) => (u,d) => [-4.54 + .023*(u+centre) - d, .41 + u + centre];
const side = (north) => (u,d)=>[-.3+u,edgeAt(!north,-.3+u)+(north?d:-d)];
function pointedNiche(width,sill,spring,peak,depth,project,reach=.16) {
  const w = width/2;
  const profile = [[-w,sill],[w,sill],[w,spring],[.65*w,spring+(peak-spring)*.38],
    [0,peak],[-.65*w,spring+(peak-spring)*.38],[-w,spring]];
  const ring = (d,drop)=>profile.map(([u,lev],i)=>[...project(u,d),z(lev-(i>=2?drop:0))]);
  return hull([...ring(reach,-reach-.09),...ring(-depth,depth+.20)]);
}
const niches = [
  pointedNiche(1.79,2.48,4.46,5.68,.22,front(0)),
  ...[-.44,.44].map(u=>pointedNiche(.78,2.48,4.62,5.85,.38,front(u))),
  pointedNiche(.91,6.66,6.94,7.43,.27,front(0),.46),
  pointedNiche(1.62,3.59,4.85,5.95,.31,side(true)),
  pointedNiche(1.57,3.55,4.82,5.91,.31,side(false)),
];
const kapel = union([walls,roof,...wallCorners]).subtract(union(niches));
if (kapel.status() !== 'NoError' || kapel.genus() !== 0 || kapel.decompose().length !== 1) {
  throw new Error('Verwacht één gesloten kapelvolume');
}
const steep = downFaces(kapel,base);
if (steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes: [['building:kapel',kapel]],
  catalog: {
    name: 'Kapel op begraafplaats Kleverlaan (Haarlem)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-6,0],[-5.7,-2.8],[-5.4,3.1],[-3,-3],[-1,-3],[1,-3],
      [3,-3],[4,3.9],[1,3.9],[-1,3.9],[-3,3.8],[5,.5]],
    replacesBuildings: ['NL.IMBAG.Pand.0392100000039637'],
    description: 'Kleine houten begraafplaatskapel van J.D. Zocher jr. met steil zadeldak, een dubbele spitsboogingang en zijvensters.',
    realWorld: {construction: '1832', bagFootprintM2: 41.08, groundNapM:groundNap, ridgeNapM:9.23},
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/513293',
      'https://haarlem.nl/hierna-haarlem/begraafpark-kleverlaan',
      'https://www.dodenakkers.nl/artikelen-overzicht/begraafplaatsen/begraafplaatsen-in-noord-holland/kleverlaan.html',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000039637',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
