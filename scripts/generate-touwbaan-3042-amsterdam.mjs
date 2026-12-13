// Touwbaan 30–42 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181506",
  origin: [123427.33,486930.71],
  groundHeight: 45.027,
  groundSamplePoints: [[5.224,5.184],[2.339,8.09],[8.11,2.278],[5.969,5.924]],
  groundNapM: 2.037,
  parts: [
  {
    vertices: [
      [10.038,-1.569,-0.55],
      [1.509,-10.034,-0.55],
      [-10.035,1.59,-0.55],
      [-1.504,10.054,-0.55],
      [-1.504,10.054,11.559],
      [1.509,-10.034,11.552],
      [10.038,-1.569,11.554],
      [-10.035,1.59,11.556],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [0,6,5],
      [3,4,6],
      [6,0,3],
      [5,2,1],
      [2,5,7],
      [2,7,3],
      [4,3,7],
      [5,6,4],
      [4,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[10.038,-1.579],[-1.505,10.044]],
    margin: 0.44,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.7,0.636],[3.89,5.54,0.636],[6.55,8.21,0.636],[9.22,10.87,0.636]],
    depth: 0.41,
    arch: 0,
    crown: 11.51,
    sill: false,
    ledge: 3.22,
  },
  {
    line: [[-10.035,1.579],[1.508,-10.044]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,2.7,0.636],[3.89,5.54,0.636],[6.55,8.21,0.636],[9.22,10.87,0.636]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "touwbaan-3042-amsterdam",
  name: "Touwbaan 30–42 (Amsterdam)",
  description: "Touwbaan 30–42 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241204_1003_Track49_Sphere_00010/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
