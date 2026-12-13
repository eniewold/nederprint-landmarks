// Kerkstraat 308 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179215",
  origin: [121442.33,486183.81],
  groundHeight: 44.505,
  groundSamplePoints: [[1.108,4.804],[2.365,4.514],[-0.149,5.094],[1.344,5.827]],
  groundNapM: 1.515,
  parts: [
  {
    vertices: [
      [1.721,-4.05,-0.55],
      [-3.309,-2.898,-0.55],
      [-1.71,4.082,-0.55],
      [3.317,2.921,-0.55],
      [2.666,0.076,-0.55],
      [-2.379,1.164,-0.55],
      [3.317,2.921,7.66],
      [-1.71,4.082,7.588],
      [2.666,0.076,11.624],
      [-2.379,1.164,11.654],
      [-3.309,-2.898,8.114],
      [1.721,-4.05,8.028],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [3,6,4],
      [8,4,6],
      [10,5,1],
      [5,10,9],
      [7,2,5],
      [5,9,7],
      [11,1,0],
      [1,11,10],
      [4,8,11],
      [11,0,4],
      [6,7,8],
      [9,8,7],
      [9,10,11],
      [11,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.318,2.908],[-1.71,4.069]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.44,0.561],[5.52,7.66,0.561]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.3,
    sill: true,
    ledge: 4.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-308-amsterdam",
  name: "Kerkstraat 308 (Amsterdam)",
  description: "Kerkstraat 308 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01223/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
