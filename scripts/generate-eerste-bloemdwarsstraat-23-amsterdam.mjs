// Eerste Bloemdwarsstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172581",
  origin: [120582.82,487458.79],
  groundHeight: 43.442,
  groundSamplePoints: [[-4.227,-1.572],[-4.662,-0.437],[-3.792,-2.706],[-5.207,-1.948]],
  groundNapM: 0.452,
  parts: [
  {
    vertices: [
      [3.807,-1.21,-0.55],
      [-2.093,-3.368,-0.55],
      [-3.832,1.172,-0.55],
      [2.136,3.354,-0.55],
      [-2.093,-3.368,9.164],
      [3.807,-1.21,9.098],
      [2.136,3.354,8.975],
      [-3.832,1.172,9.041],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.836,1.181],[-2.096,-3.358]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.18,0.528],[4.26,5.87,0.528],[6.77,8.38,0.528]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.02,
    sill: true,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-bloemdwarsstraat-23-amsterdam",
  name: "Eerste Bloemdwarsstraat 23 (Amsterdam)",
  description: "Eerste Bloemdwarsstraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track09_Sphere_00087/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002531?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
