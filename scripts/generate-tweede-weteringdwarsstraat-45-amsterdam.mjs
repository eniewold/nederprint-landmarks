// Tweede Weteringdwarsstraat 45 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175094",
  origin: [121109.58,486073.49],
  groundHeight: 43.856,
  groundSamplePoints: [[-2.15,-9.996],[-4.162,-9.595],[-0.138,-10.398],[-2.356,-11.026]],
  groundNapM: 0.866,
  parts: [
  {
    vertices: [
      [-2.11,9.567,-0.55],
      [5.906,7.819,-0.55],
      [2.138,-9.463,-0.55],
      [-5.909,-7.856,-0.55],
      [-3.459,3.382,-0.55],
      [4.678,2.189,-0.55],
      [-2.11,9.567,3.621],
      [-3.459,3.382,3.804],
      [4.678,2.189,12.814],
      [4.678,2.189,3.741],
      [-3.459,3.382,12.785],
      [-5.909,-7.856,12.686],
      [5.906,7.819,3.575],
      [2.138,-9.463,12.711],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [7,10,8],
      [8,9,7],
      [7,4,3],
      [7,11,10],
      [11,7,3],
      [0,6,12],
      [12,1,0],
      [1,12,5],
      [9,5,12],
      [11,3,2],
      [2,13,11],
      [9,8,13],
      [2,5,9],
      [9,13,2],
      [6,7,9],
      [9,12,6],
      [10,11,13],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.909,-7.869],[2.138,-9.476]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.98,0.615],[4.17,6.11,0.615],[7.12,9.06,0.615],[10.07,12.02,0.615]],
    depth: 0.41,
    arch: 0,
    crown: 12.66,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringdwarsstraat-45-amsterdam",
  name: "Tweede Weteringdwarsstraat 45 (Amsterdam)",
  description: "Tweede Weteringdwarsstraat 45 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track21_Sphere_00013/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002601?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
