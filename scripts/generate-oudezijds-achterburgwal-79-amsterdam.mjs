// Oudezijds Achterburgwal 79 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177896",
  origin: [121761.77,487314.63],
  groundHeight: 43.288,
  groundSamplePoints: [[-1.835,-4.805],[-3.114,-4.434],[-0.556,-5.176],[-2.128,-5.813]],
  groundNapM: 0.298,
  parts: [
  {
    vertices: [
      [-1.22,4.237,-0.55],
      [4.103,2.685,-0.55],
      [1.099,-4.252,-0.55],
      [-4.015,-2.766,-0.55],
      [-2.952,-0.103,-0.55],
      [2.517,-0.976,-0.55],
      [2.517,-0.976,11.689],
      [4.103,2.685,7.538],
      [1.099,-4.252,8.018],
      [-1.22,4.237,7.886],
      [-2.952,-0.103,10.969],
      [-4.015,-2.766,8.01],
      [-2.952,-0.103,12.756],
      [0.082,-0.185,11.769],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [1,7,5],
      [6,5,7],
      [5,6,8],
      [8,2,5],
      [0,9,7],
      [7,1,0],
      [11,4,3],
      [4,11,10],
      [11,3,2],
      [2,8,11],
      [9,0,4],
      [10,12,9],
      [9,4,10],
      [12,10,13],
      [7,9,13],
      [13,6,7],
      [12,13,9],
      [8,6,13],
      [10,11,13],
      [8,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.016,-2.766],[1.099,-4.251]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.63,0.577],[3.82,5.34,0.577],[6.35,7.88,0.577]],
    depth: 0.41,
    arch: 0,
    crown: 8.52,
    sill: false,
    ledge: 3.15,
  },
  {
    line: [[4.102,2.686],[-1.22,4.238]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.49,0.597],[3.68,5.07,0.597],[6.08,7.48,0.597]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-79-amsterdam",
  name: "Oudezijds Achterburgwal 79 (Amsterdam)",
  description: "Oudezijds Achterburgwal 79 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004693?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
