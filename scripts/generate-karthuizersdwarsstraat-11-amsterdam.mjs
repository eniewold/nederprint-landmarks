// Karthuizersdwarsstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173430",
  origin: [120556.75,488026.12],
  groundHeight: 43.914,
  groundSamplePoints: [[-7.62,-1.206],[-7.461,-2.231],[-7.778,-0.181],[-8.657,-1.366]],
  groundNapM: 0.924,
  parts: [
  {
    vertices: [
      [5.954,3.06,-0.55],
      [6.608,-1.037,-0.55],
      [-5.968,-3.048,-0.55],
      [-6.604,1.052,-0.55],
      [3.968,-1.459,-0.55],
      [3.192,2.618,-0.55],
      [3.968,-1.459,1.007],
      [6.608,-1.037,1.33],
      [-5.968,-3.048,9.433],
      [3.968,-1.459,9.504],
      [-6.604,1.052,9.448],
      [3.192,2.618,9.518],
      [3.192,2.618,1.277],
      [5.954,3.06,2.68],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [5,0,4],
      [2,5,4],
      [6,4,1],
      [1,7,6],
      [6,2,4],
      [6,9,8],
      [2,6,8],
      [8,3,2],
      [3,8,10],
      [3,10,12],
      [12,5,3],
      [11,12,10],
      [12,11,9],
      [9,6,12],
      [5,12,0],
      [13,0,12],
      [0,13,7],
      [7,1,0],
      [10,8,11],
      [9,11,8],
      [12,6,13],
      [7,13,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.603,1.051],[-5.968,-3.049]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.92,0.72],[4.11,5.93,0.65],[6.94,8.76,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.4,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "karthuizersdwarsstraat-11-amsterdam",
  name: "Karthuizersdwarsstraat 11 (Amsterdam)",
  description: "Karthuizersdwarsstraat 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track45_Sphere_00017/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003968?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
