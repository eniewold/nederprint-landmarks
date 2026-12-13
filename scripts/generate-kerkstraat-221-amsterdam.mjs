// Kerkstraat 221 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167893",
  origin: [121216.84,486258.55],
  groundHeight: 44.71,
  groundSamplePoints: [[-2.211,-9.646],[-0.842,-9.95],[-3.58,-9.342],[-2.438,-10.671]],
  groundNapM: 1.72,
  parts: [
  {
    vertices: [
      [-0.816,8.957,-0.55],
      [4.656,7.741,-0.55],
      [0.82,-8.923,-0.55],
      [-4.655,-7.707,-0.55],
      [4.656,7.741,11.049],
      [-0.816,8.957,11.108],
      [0.82,-8.923,11.181],
      [-4.655,-7.707,11.241],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.656,-7.72],[0.82,-8.936]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.07,0.602],[5.15,7.38,0.58],[8.28,10.51,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.15,
    sill: true,
    ledge: 4.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-221-amsterdam",
  name: "Kerkstraat 221 (Amsterdam)",
  description: "Kerkstraat 221 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00326/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
