// Utrechtsestraat 99 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171935",
  origin: [121743.85,486203.73],
  groundHeight: 44.272,
  groundSamplePoints: [[-11.306,-2.59],[-10.914,-4.099],[-11.698,-1.08],[-12.323,-2.853]],
  groundNapM: 1.282,
  parts: [
  {
    vertices: [
      [10.627,-0.93,-0.55],
      [-9.216,-5.268,-0.55],
      [-10.783,0.768,-0.55],
      [9.128,5.359,-0.55],
      [2.729,-2.656,-0.55],
      [1.465,3.592,-0.55],
      [1.949,-2.827,-0.55],
      [0.294,3.322,-0.55],
      [10.627,-0.93,5.83],
      [9.128,5.359,5.831],
      [-9.216,-5.268,14.74],
      [1.949,-2.827,11.573],
      [1.949,-2.827,14.445],
      [0.294,3.322,11.645],
      [0.294,3.322,14.479],
      [-10.783,0.768,14.772],
      [1.465,3.592,5.883],
      [2.729,-2.656,11.559],
      [2.729,-2.656,5.883],
      [2.568,-1.087,5.882],
      [2.568,-1.087,11.572],
      [1.465,3.592,11.624],
    ],
    faces: [
      [7,6,1],
      [1,2,7],
      [5,3,0],
      [5,6,7],
      [4,5,0],
      [6,5,4],
      [3,9,8],
      [8,0,3],
      [11,1,6],
      [11,12,10],
      [1,11,10],
      [13,14,12],
      [12,11,13],
      [10,2,1],
      [2,10,15],
      [5,16,9],
      [9,3,5],
      [19,20,17],
      [17,18,19],
      [18,6,4],
      [18,17,11],
      [6,18,11],
      [16,21,20],
      [20,19,16],
      [7,13,16],
      [16,5,7],
      [21,16,13],
      [2,15,13],
      [13,7,2],
      [14,13,15],
      [8,4,0],
      [4,8,18],
      [17,20,11],
      [13,11,20],
      [21,13,20],
      [10,12,14],
      [14,15,10],
      [9,16,19],
      [18,8,19],
      [9,19,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-10.783,0.768],[-9.216,-5.269]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.06,0.649],[5.14,7.51,0.58],[8.41,10.79,0.58],[11.69,14.06,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.7,
    sill: true,
    ledge: 4.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-99-amsterdam",
  name: "Utrechtsestraat 99 (Amsterdam)",
  description: "Utrechtsestraat 99 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track01_Sphere_00366/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
