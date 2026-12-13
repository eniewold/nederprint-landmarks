// Binnen Dommersstraat 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173294",
  origin: [120815.68,488444.16],
  groundHeight: 43.968,
  groundSamplePoints: [[3.046,-2.852],[2.311,-3.622],[3.78,-2.083],[3.805,-3.577]],
  groundNapM: 0.978,
  parts: [
  {
    vertices: [
      [-3.526,0.361,-0.55],
      [-0.637,3.485,-0.55],
      [3.343,-0.196,-0.55],
      [3.165,-0.382,-0.55],
      [3.364,-0.561,-0.55],
      [0.602,-3.457,-0.55],
      [-0.637,3.485,9.792],
      [-3.526,0.361,9.785],
      [0.602,-3.457,9.723],
      [3.343,-0.196,9.732],
      [3.165,-0.382,9.732],
      [3.364,-0.561,9.729],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [8,0,5],
      [0,8,7],
      [1,6,9],
      [9,2,1],
      [9,10,2],
      [3,2,10],
      [3,10,11],
      [11,4,3],
      [4,11,8],
      [8,5,4],
      [6,7,10],
      [10,9,6],
      [8,11,10],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.6,-3.46],[3.538,-0.381]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.02,0.72],[4.21,6.12,0.65],[7.13,9.05,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.69,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-dommersstraat-26-amsterdam",
  name: "Binnen Dommersstraat 26 (Amsterdam)",
  description: "Binnen Dommersstraat 26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track07_Sphere_00011/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002941?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
