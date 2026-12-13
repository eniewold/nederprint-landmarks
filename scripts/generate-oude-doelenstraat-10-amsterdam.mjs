// Oude Doelenstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178824",
  origin: [121573.86,487190.53],
  groundHeight: 44.777,
  groundSamplePoints: [[3.008,5.068],[2.111,5.595],[3.906,4.54],[3.54,5.973]],
  groundNapM: 1.787,
  parts: [
  {
    vertices: [
      [0.525,4.948,-0.55],
      [4.115,2.837,-0.55],
      [-0.541,-4.982,-0.55],
      [-4.119,-2.852,-0.55],
      [-2.149,-4.025,-0.55],
      [1.553,4.343,-0.55],
      [3.513,3.192,-0.55],
      [1.553,4.343,14.902],
      [0.525,4.948,13.434],
      [-0.541,-4.982,13.886],
      [4.115,2.837,13.615],
      [-4.119,-2.852,13.322],
      [1.561,2.433,14.88],
      [1.561,2.433,16.066],
      [3.251,2.817,14.513],
      [-2.149,-4.025,16.146],
      [1.561,2.433,16.094],
      [1.451,2.612,15.865],
      [1.451,2.612,14.906],
      [1.067,3.353,14.998],
      [3.513,3.192,14.46],
    ],
    faces: [
      [5,3,0],
      [2,6,1],
      [6,2,4],
      [3,5,4],
      [6,4,5],
      [0,8,5],
      [7,5,8],
      [1,10,2],
      [9,2,10],
      [11,0,3],
      [0,11,8],
      [13,14,12],
      [9,4,2],
      [4,9,15],
      [16,15,13],
      [18,19,17],
      [18,17,12],
      [13,12,17],
      [16,13,17],
      [11,3,4],
      [4,15,11],
      [6,20,10],
      [10,1,6],
      [5,7,20],
      [20,6,5],
      [11,15,16],
      [19,7,8],
      [11,16,17],
      [19,8,11],
      [11,17,19],
      [9,10,15],
      [13,15,14],
      [20,14,10],
      [14,15,10],
      [12,14,18],
      [19,18,7],
      [20,7,14],
      [14,7,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.119,2.849],[0.529,4.959]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.91,0.72],[4.99,7.25,0.58],[8.15,10.41,0.58],[11.31,13.58,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.22,
    sill: true,
    ledge: 4.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-doelenstraat-10-amsterdam",
  name: "Oude Doelenstraat 10 (Amsterdam)",
  description: "Oude Doelenstraat 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track13_Sphere_00010/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004759?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
