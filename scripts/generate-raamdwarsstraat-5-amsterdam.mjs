// Raamdwarsstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169928",
  origin: [120502.38,486567.05],
  groundHeight: 43.716,
  groundSamplePoints: [[-3.885,-1.966],[-4.654,-0.111],[-3.117,-3.821],[-4.855,-2.368]],
  groundNapM: 0.726,
  parts: [
  {
    vertices: [
      [-4.174,2.258,-0.55],
      [1.08,5.06,-0.55],
      [4.227,-2.049,-0.55],
      [-1.101,-5.162,-0.55],
      [1.08,5.06,14.541],
      [-4.174,2.258,14.207],
      [4.227,-2.049,14.585],
      [-1.101,-5.162,14.241],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-4.175,2.261],[-1.101,-5.16]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.91,0.606],[4.99,7.25,0.58],[8.15,10.41,0.58],[11.31,13.56,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.2,
    sill: true,
    ledge: 4.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "raamdwarsstraat-5-amsterdam",
  name: "Raamdwarsstraat 5 (Amsterdam)",
  description: "Raamdwarsstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track37_Sphere_00010/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004605?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
