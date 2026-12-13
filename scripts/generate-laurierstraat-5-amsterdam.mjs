// Laurierstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173936",
  origin: [120620.73,487296.42],
  groundHeight: 43.835,
  groundSamplePoints: [[-2.702,6.603],[-1.702,7.003],[-3.701,6.203],[-3.091,7.578]],
  groundNapM: 0.845,
  parts: [
  {
    vertices: [
      [0.222,-6.161,-0.55],
      [-4.198,4.565,-0.55],
      [-0.2,6.164,-0.55],
      [4.205,-4.521,-0.55],
      [2.409,-5.26,-0.55],
      [-0.349,-4.777,-0.55],
      [-2.504,5.242,-0.55],
      [2.409,-5.26,12.987],
      [2.409,-5.26,2.906],
      [4.205,-4.521,9.697],
      [-0.349,-4.777,9.812],
      [-0.349,-4.777,3.007],
      [1.773,-3.902,2.882],
      [1.773,-3.902,12.995],
      [0.222,-6.161,3.036],
      [-4.198,4.565,10.521],
      [-0.2,6.164,8.847],
      [-2.504,5.242,13.049],
    ],
    faces: [
      [5,3,4],
      [4,0,5],
      [5,1,6],
      [3,5,2],
      [2,5,6],
      [8,4,3],
      [8,9,7],
      [9,8,3],
      [10,11,12],
      [12,13,10],
      [11,5,0],
      [0,14,11],
      [11,1,5],
      [11,10,15],
      [1,11,15],
      [13,12,8],
      [8,7,13],
      [2,16,3],
      [9,3,16],
      [6,17,16],
      [16,2,6],
      [1,15,6],
      [17,6,15],
      [8,0,4],
      [0,8,14],
      [7,9,13],
      [16,17,9],
      [13,9,17],
      [13,15,10],
      [15,13,17],
      [12,11,14],
      [14,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.201,6.149],[-4.2,4.55]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,2.71,0.72],[3.64,5.02,0.65],[6.25,7.63,0.65],[8.48,9.86,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.43,
    sill: false,
    ledge: 2.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "laurierstraat-5-amsterdam",
  name: "Laurierstraat 5 (Amsterdam)",
  description: "Laurierstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01488/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004137?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
