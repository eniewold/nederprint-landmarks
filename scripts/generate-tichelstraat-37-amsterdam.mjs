// Tichelstraat 37 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173069",
  origin: [120537.28,487984.11],
  groundHeight: 43.484,
  groundSamplePoints: [[-4.796,-1.324],[-4.452,-2.256],[-5.139,-0.391],[-5.781,-1.687]],
  groundNapM: 0.494,
  parts: [
  {
    vertices: [
      [3.95,-1.124,-0.55],
      [-2.842,-2.721,-0.55],
      [-4.217,1.009,-0.55],
      [3.121,2.731,-0.55],
      [-2.842,-2.721,9.132],
      [3.95,-1.124,9.107],
      [3.121,2.731,9.157],
      [-4.217,1.009,9.184],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-4.216,1.008],[-2.842,-2.722]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.1,0.72],[4.25,5.97,0.65],[6.97,8.69,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.1,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "tichelstraat-37-amsterdam",
  name: "Tichelstraat 37 (Amsterdam)",
  description: "Tichelstraat 37 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00221/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005116?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
