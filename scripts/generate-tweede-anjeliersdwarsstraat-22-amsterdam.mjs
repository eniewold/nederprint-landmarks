// Tweede Anjeliersdwarsstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173136",
  origin: [120567.06,487855.29],
  groundHeight: 43.507,
  groundSamplePoints: [[5.987,2.114],[5.443,3.513],[6.531,0.716],[6.965,2.495]],
  groundNapM: 0.517,
  parts: [
  {
    vertices: [
      [5.82,-1.182,-0.55],
      [-3.635,-4.439,-0.55],
      [-5.808,1.154,-0.55],
      [3.645,4.412,-0.55],
      [2.279,3.941,-0.55],
      [4.525,-1.628,-0.55],
      [-1.865,-3.829,-0.55],
      [-3.825,1.838,-0.55],
      [3.645,4.412,11.027],
      [2.279,3.941,13.175],
      [-3.825,1.838,13.063],
      [5.82,-1.182,11.107],
      [-5.808,1.154,9.64],
      [-3.635,-4.439,9.97],
      [-1.865,-3.829,13.025],
      [4.525,-1.628,13.143],
    ],
    faces: [
      [5,3,0],
      [7,1,2],
      [6,4,5],
      [3,5,4],
      [1,7,6],
      [4,6,7],
      [4,9,8],
      [8,3,4],
      [7,10,4],
      [9,4,10],
      [3,8,0],
      [11,0,8],
      [12,2,1],
      [1,13,12],
      [13,1,6],
      [6,14,13],
      [14,6,5],
      [5,15,14],
      [11,5,0],
      [5,11,15],
      [2,12,7],
      [10,7,12],
      [9,10,14],
      [14,15,9],
      [8,9,11],
      [15,11,9],
      [14,12,13],
      [12,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.816,-1.172],[3.641,4.422]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.633],[3.96,5.68,0.633],[6.69,8.42,0.633],[9.43,11.15,0.633]],
    depth: 0.41,
    arch: 0,
    crown: 11.79,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-anjeliersdwarsstraat-22-amsterdam",
  name: "Tweede Anjeliersdwarsstraat 22 (Amsterdam)",
  description: "Tweede Anjeliersdwarsstraat 22 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track33_Sphere_00029/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002567?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
