// Hoogte Kadijk 80–82 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181556",
  origin: [122832.67,486941.18],
  groundHeight: 45.449,
  groundSamplePoints: [[2.41,4.242],[-0.404,5.819],[5.225,2.665],[2.924,5.158]],
  groundNapM: 2.459,
  parts: [
  {
    vertices: [
      [-7.368,0.158,-0.55],
      [-3.86,6.26,-0.55],
      [-0.17,4.22,-0.55],
      [3.58,2.019,-0.55],
      [7.381,-0.08,-0.55],
      [3.823,-6.276,-0.55],
      [3.823,-6.276,11.637],
      [7.381,-0.08,11.628],
      [3.58,2.019,11.626],
      [-0.17,4.22,11.625],
      [-7.368,0.158,11.632],
      [-3.86,6.26,11.623],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [3,0,2],
      [0,3,5],
      [4,7,5],
      [6,5,7],
      [3,8,4],
      [7,4,8],
      [2,9,3],
      [8,3,9],
      [10,0,5],
      [5,6,10],
      [1,11,2],
      [9,2,11],
      [11,1,0],
      [0,10,11],
      [6,8,10],
      [6,7,8],
      [11,10,9],
      [9,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.379,-0.09],[-3.878,6.219]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.71,0.687],[3.9,5.58,0.65],[6.59,8.26,0.65],[9.27,10.94,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.58,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-8082-amsterdam",
  name: "Hoogte Kadijk 80–82 (Amsterdam)",
  description: "Hoogte Kadijk 80–82 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track08_Sphere_00029/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
