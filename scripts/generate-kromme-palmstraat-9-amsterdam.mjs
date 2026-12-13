// Kromme Palmstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176780",
  origin: [120657.22,488407.25],
  groundHeight: 43.543,
  groundSamplePoints: [[3.322,-1.323],[4.661,2.055],[1.984,-4.7],[4.299,-1.709]],
  groundNapM: 0.553,
  parts: [
  {
    vertices: [
      [-0.609,-7.577,-0.55],
      [-4.755,-5.934,-0.55],
      [0.607,7.591,-0.55],
      [4.745,5.934,-0.55],
      [2.354,-0.1,-0.55],
      [-1.635,1.936,-0.55],
      [-1.635,1.936,3.034],
      [-1.635,1.936,2.439],
      [2.354,-0.1,2.429],
      [2.354,-0.1,2.74],
      [-4.755,-5.934,2.589],
      [0.607,7.591,3.041],
      [4.745,5.934,2.748],
      [-0.609,-7.577,2.571],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [9,7,8],
      [7,9,6],
      [7,5,1],
      [1,10,7],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,12],
      [12,3,2],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [13,1,0],
      [1,13,10],
      [4,8,0],
      [13,0,8],
      [11,6,12],
      [9,12,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.756,-5.937],[-0.61,-7.58]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.89,0.72]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.61,-7.58],[4.745,5.93]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,1.87,0.518]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.745,5.93],[0.606,7.587]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.13,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kromme-palmstraat-9-amsterdam",
  name: "Kromme Palmstraat 9 (Amsterdam)",
  description: "Kromme Palmstraat 9 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002549/pano_0000_002544/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004052?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
