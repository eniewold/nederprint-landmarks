// Oude Looiersstraat 3–5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169412",
  origin: [120590.34,486951.05],
  groundHeight: 43.629,
  groundSamplePoints: [[-2.155,4.148],[1.347,5.965],[-5.657,2.331],[-2.638,5.08]],
  groundNapM: 0.639,
  parts: [
  {
    vertices: [
      [-2.551,2.409,-0.55],
      [5.471,6.571,-0.55],
      [8.53,0.677,-0.55],
      [-5.479,-6.591,-0.55],
      [-8.537,-0.695,-0.55],
      [-2.586,2.392,-0.55],
      [8.53,0.677,11.49],
      [5.471,6.571,11.515],
      [-2.586,2.392,11.506],
      [-8.537,-0.695,11.499],
      [-2.551,2.409,11.506],
      [-5.479,-6.591,11.474],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [3,5,0],
      [3,0,2],
      [1,7,6],
      [6,2,1],
      [4,9,5],
      [8,5,9],
      [8,10,5],
      [0,5,10],
      [11,3,2],
      [2,6,11],
      [11,4,3],
      [4,11,9],
      [0,10,1],
      [7,1,10],
      [11,6,10],
      [8,9,11],
      [7,10,6],
      [10,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.471,6.583],[-8.537,-0.684]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.68,0.685],[3.87,5.52,0.65],[6.53,8.17,0.65],[9.18,10.82,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.46,
    sill: false,
    ledge: 3.2,
  },
  {
    line: [[-5.48,-6.578],[8.529,0.689]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.68,0.685],[3.87,5.5,0.65],[6.51,8.15,0.65],[9.16,10.8,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-looiersstraat-35-amsterdam",
  name: "Oude Looiersstraat 3–5 (Amsterdam)",
  description: "Oude Looiersstraat 3–5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track22_Sphere_00009/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004763?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
