// Egelantiersstraat 172 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170112",
  origin: [120508.34,487734.82],
  groundHeight: 43.489,
  groundSamplePoints: [[2.421,-7.675],[1.443,-7.99],[3.401,-7.36],[2.743,-8.675]],
  groundNapM: 0.499,
  parts: [
  {
    vertices: [
      [-2.565,7.19,-0.55],
      [-1.675,7.41,-0.55],
      [-1.665,7.614,-0.55],
      [-0.57,7.975,-0.55],
      [3.969,-5.771,-0.55],
      [0.054,-7.03,-0.55],
      [-3.7,4.334,-0.55],
      [-1.826,4.953,-0.55],
      [3.642,-4.778,-0.55],
      [-0.253,-6.102,-0.55],
      [-0.253,-6.102,13.031],
      [-0.253,-6.102,9.743],
      [3.642,-4.778,9.863],
      [3.642,-4.778,13.064],
      [3.969,-5.771,9.771],
      [-1.826,4.953,12.72],
      [-3.7,4.334,12.704],
      [0.054,-7.03,9.656],
      [-0.57,7.975,12.665],
      [-1.675,7.41,12.66],
      [-2.565,7.19,12.65],
      [-1.665,7.614,12.655],
    ],
    faces: [
      [7,3,8],
      [9,4,5],
      [7,9,6],
      [7,0,1],
      [3,1,2],
      [4,9,8],
      [3,7,1],
      [9,7,8],
      [10,11,12],
      [12,13,10],
      [8,12,14],
      [14,4,8],
      [6,16,7],
      [15,7,16],
      [11,6,9],
      [11,10,16],
      [6,11,16],
      [17,5,4],
      [4,14,17],
      [17,9,5],
      [9,17,11],
      [3,18,12],
      [12,8,3],
      [13,12,18],
      [0,20,1],
      [19,1,20],
      [20,0,7],
      [7,15,20],
      [21,2,1],
      [1,19,21],
      [2,21,3],
      [18,3,21],
      [14,12,11],
      [11,17,14],
      [10,13,15],
      [15,16,10],
      [19,20,15],
      [18,21,19],
      [18,15,13],
      [18,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.05,-7.02],[3.966,-5.76]],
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
  slug: "egelantiersstraat-172-amsterdam",
  name: "Egelantiersstraat 172 (Amsterdam)",
  description: "Egelantiersstraat 172 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track07_Sphere_00146/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
