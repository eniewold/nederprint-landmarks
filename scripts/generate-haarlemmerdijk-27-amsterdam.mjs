// Haarlemmerdijk 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177503",
  origin: [121033.49,488345.04],
  groundHeight: 45.52,
  groundSamplePoints: [[3.238,3.469],[3.933,2.823],[2.543,4.114],[3.953,4.238]],
  groundNapM: 2.53,
  parts: [
  {
    vertices: [
      [0.929,3.78,-0.55],
      [3.71,1.199,-0.55],
      [-0.929,-3.754,-0.55],
      [-3.699,-1.162,-0.55],
      [3.71,1.199,11.965],
      [0.929,3.78,11.936],
      [-0.929,-3.754,11.77],
      [-3.699,-1.162,11.742],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.71,1.189],[0.93,3.769]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.79,0.72],[3.98,5.73,0.65],[6.74,8.49,0.65],[9.5,11.26,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.9,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerdijk-27-amsterdam",
  name: "Haarlemmerdijk 27 (Amsterdam)",
  description: "Haarlemmerdijk 27 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_1256_Track12_Sphere_00652/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003780?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
