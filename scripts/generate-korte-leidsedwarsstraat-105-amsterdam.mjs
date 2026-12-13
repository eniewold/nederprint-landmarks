// Korte Leidsedwarsstraat 105 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169638",
  origin: [120747.29,486315.27],
  groundHeight: 44.052,
  groundSamplePoints: [[-4.792,-4.157],[-3.76,-5.371],[-5.823,-2.943],[-5.592,-4.837]],
  groundNapM: 1.062,
  parts: [
  {
    vertices: [
      [-1.616,-5.645,-0.55],
      [-2.159,-4.879,-0.55],
      [-2.301,-5.009,-0.55],
      [-5.826,-0.861,-0.55],
      [1.725,5.7,-0.55],
      [5.822,0.877,-0.55],
      [-4.52,0.273,-0.55],
      [-0.426,-4.601,-0.55],
      [5.822,0.877,13.02],
      [1.725,5.7,12.97],
      [-3.166,-3.289,13.012],
      [-3.166,-3.289,11.635],
      [-1.2,-3.679,13.023],
      [-4.52,0.273,12.981],
      [-5.826,-0.861,11.086],
      [-0.426,-4.601,13.032],
      [-1.616,-5.645,11.297],
      [-2.301,-5.009,11.162],
      [-2.159,-4.879,11.374],
      [-3.842,-0.534,12.99],
    ],
    faces: [
      [1,2,3],
      [6,4,5],
      [7,0,1],
      [1,3,6],
      [6,5,7],
      [7,1,6],
      [4,9,5],
      [8,5,9],
      [10,11,12],
      [3,14,6],
      [13,6,14],
      [6,13,9],
      [9,4,6],
      [8,7,5],
      [7,8,15],
      [16,0,7],
      [7,15,16],
      [14,3,2],
      [2,17,14],
      [16,1,0],
      [1,16,18],
      [17,2,1],
      [1,18,17],
      [11,10,19],
      [9,13,19],
      [15,8,12],
      [19,10,12],
      [12,8,19],
      [9,19,8],
      [15,12,18],
      [18,16,15],
      [14,17,11],
      [19,13,14],
      [11,18,12],
      [11,19,14],
      [18,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.826,-0.855],[-1.7,-5.711]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.24,0.658],[5.32,7.71,0.58],[8.61,11.01,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.65,
    sill: true,
    ledge: 4.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-leidsedwarsstraat-105-amsterdam",
  name: "Korte Leidsedwarsstraat 105 (Amsterdam)",
  description: "Korte Leidsedwarsstraat 105 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0954_Track14_Sphere_00011/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004079?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
