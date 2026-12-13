// Kerkstraat 174 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167554",
  origin: [121112.36,486253.98],
  groundHeight: 44.673,
  groundSamplePoints: [[2.175,9.767],[3.723,9.413],[0.627,10.12],[2.409,10.79]],
  groundNapM: 1.683,
  parts: [
  {
    vertices: [
      [1.219,-9.127,-0.55],
      [-4.982,-7.749,-0.55],
      [-1.222,9.171,-0.55],
      [4.97,7.755,-0.55],
      [1.813,-6.455,-0.55],
      [-4.352,-4.916,-0.55],
      [-4.352,-4.916,12.99],
      [-4.352,-4.916,4.065],
      [1.813,-6.455,3.994],
      [1.813,-6.455,12.887],
      [4.97,7.755,12.714],
      [-1.222,9.171,12.818],
      [-4.982,-7.749,4.064],
      [1.219,-9.127,3.993],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [9,7,8],
      [7,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,10],
      [10,3,2],
      [12,5,1],
      [5,12,7],
      [13,1,0],
      [1,13,12],
      [4,8,13],
      [13,0,4],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.97,7.743],[-1.222,9.158]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.43,0.656],[4.51,6.43,0.58],[7.33,9.24,0.58],[10.14,12.06,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.7,
    sill: true,
    ledge: 3.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-174-amsterdam",
  name: "Kerkstraat 174 (Amsterdam)",
  description: "Kerkstraat 174 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00345/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
