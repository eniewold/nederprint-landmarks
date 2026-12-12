// Admiralengracht 289 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012108056",
  origin: [118794.47,487335.44],
  groundHeight: 43.479,
  groundSamplePoints: [[5.861,1.154],[5.557,2.878],[6.165,-0.569],[6.895,1.337]],
  groundNapM: 0.489,
  parts: [
  {
    vertices: [
      [5.14,-2.534,-0.55],
      [-4.492,-4.231,-0.55],
      [-5.147,-0.508,-0.55],
      [-3.925,-0.293,-0.55],
      [-4.483,2.878,-0.55],
      [3.924,4.359,-0.55],
      [-0.467,3.585,-0.55],
      [-1.136,-3.639,-0.55],
      [3.924,4.359,14.622],
      [-0.467,3.585,12.625],
      [-0.467,3.585,14.581],
      [-1.13,-0.251,12.497],
      [-1.13,-0.251,14.613],
      [-4.483,2.878,12.351],
      [-3.925,-0.293,12.317],
      [-5.147,-0.508,12.234],
      [-4.492,-4.231,12.193],
      [-1.136,-3.639,12.422],
      [-1.803,0.049,14.603],
      [-1.803,0.049,12.461],
      [-1.136,-3.639,14.649],
      [5.14,-2.534,14.707],
    ],
    faces: [
      [3,4,6],
      [6,5,0],
      [3,1,2],
      [7,6,0],
      [1,3,7],
      [6,7,3],
      [9,10,8],
      [5,6,9],
      [9,8,5],
      [12,9,11],
      [9,12,10],
      [14,4,3],
      [4,14,13],
      [2,15,3],
      [14,3,15],
      [16,2,1],
      [2,16,15],
      [16,1,7],
      [7,17,16],
      [4,13,6],
      [9,6,13],
      [18,19,17],
      [17,20,18],
      [5,8,0],
      [21,0,8],
      [19,18,11],
      [12,11,18],
      [17,7,0],
      [17,21,20],
      [21,17,0],
      [16,17,14],
      [14,15,16],
      [9,13,19],
      [19,11,9],
      [19,14,17],
      [14,19,13],
      [12,18,20],
      [8,10,12],
      [20,21,12],
      [8,12,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.139,-2.527],[3.924,4.367]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.69,0.65],[6.7,8.44,0.65],[9.45,11.2,0.65],[12.21,13.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.59,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-289-amsterdam",
  name: "Admiralengracht 289",
  description: "De gevel aan de waterzijde is circa 7,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00383/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
