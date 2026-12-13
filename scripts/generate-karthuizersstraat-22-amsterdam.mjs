// Karthuizersstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173428",
  origin: [120554.55,488014.71],
  groundHeight: 43.989,
  groundSamplePoints: [[-3.679,-0.619],[-3.296,-2.977],[-4.061,1.74],[-4.715,-0.787]],
  groundNapM: 0.999,
  parts: [
  {
    vertices: [
      [2.21,-4.391,-0.55],
      [-1.01,-4.665,-0.55],
      [-1.063,-4.496,-0.55],
      [-1.65,-4.694,-0.55],
      [-3.112,4.317,-0.55],
      [1.62,5.072,-0.55],
      [3.11,-4.259,-0.55],
      [-0.759,4.692,-0.55],
      [0.605,-4.527,-0.55],
      [-3.112,4.317,10.281],
      [-1.65,-4.694,10.535],
      [-1.063,-4.496,11.551],
      [-0.759,4.692,14.245],
      [1.62,5.072,10.324],
      [-1.01,-4.665,11.596],
      [0.605,-4.527,14.289],
      [2.21,-4.391,11.673],
      [3.11,-4.259,10.191],
    ],
    faces: [
      [2,4,7],
      [0,5,6],
      [7,0,8],
      [8,1,2],
      [4,2,3],
      [0,7,5],
      [8,2,7],
      [9,4,3],
      [3,10,9],
      [10,3,2],
      [2,11,10],
      [4,9,7],
      [12,7,9],
      [7,12,13],
      [13,5,7],
      [14,1,8],
      [8,15,14],
      [11,2,1],
      [1,14,11],
      [16,8,0],
      [8,16,15],
      [5,13,17],
      [17,6,5],
      [17,0,6],
      [0,17,16],
      [11,14,15],
      [11,12,9],
      [9,10,11],
      [12,11,15],
      [12,15,16],
      [17,13,16],
      [12,16,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.581,-5.12],[3.111,-4.26]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.85,0.517],[4.49,6.95,0.517],[7.95,10.42,0.517]],
    depth: 0.26,
    arch: 0,
    crown: 11.34,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.111,4.315],[-1.581,-5.12]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.61,0.567],[3.8,5.37,0.567],[6.38,7.95,0.567],[8.96,10.53,0.567]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "karthuizersstraat-22-amsterdam",
  name: "Karthuizersstraat 22 (Amsterdam)",
  description: "Karthuizersstraat 22 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00041/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003970?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
