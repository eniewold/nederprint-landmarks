// Eerste Bloemdwarsstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172772",
  origin: [120578.9,487469.09],
  groundHeight: 43.381,
  groundSamplePoints: [[-4.309,-1.642],[-3.771,-2.968],[-4.846,-0.317],[-5.282,-2.037]],
  groundNapM: 0.391,
  parts: [
  {
    vertices: [
      [4.059,-1.584,-0.55],
      [-1.98,-3.796,-0.55],
      [-4.129,1.506,-0.55],
      [2.095,3.783,-0.55],
      [-1.98,-3.796,12.307],
      [4.059,-1.584,12.412],
      [2.095,3.783,12.237],
      [-4.129,1.506,12.128],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.132,1.516],[-1.983,-3.786]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.612],[4.33,6.12,0.58],[7.02,8.8,0.58],[9.7,11.49,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.13,
    sill: true,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-bloemdwarsstraat-19-amsterdam",
  name: "Eerste Bloemdwarsstraat 19 (Amsterdam)",
  description: "Eerste Bloemdwarsstraat 19 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track09_Sphere_00085/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002531?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
