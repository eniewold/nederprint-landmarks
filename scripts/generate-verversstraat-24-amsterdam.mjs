// Verversstraat 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178908",
  origin: [121731.35,486877.21],
  groundHeight: 44.278,
  groundSamplePoints: [[3.249,-2.054],[4.076,-0.854],[2.423,-3.255],[4.114,-2.65]],
  groundNapM: 1.288,
  parts: [
  {
    vertices: [
      [-0.538,3.66,-0.55],
      [3.793,1.099,-0.55],
      [0.486,-3.702,-0.55],
      [-3.746,-1.143,-0.55],
      [1.613,2.389,-0.55],
      [-1.636,-2.419,-0.55],
      [-1.636,-2.419,9.756],
      [0.486,-3.702,6.391],
      [-0.538,3.66,6.637],
      [-3.746,-1.143,6.61],
      [3.793,1.099,6.39],
      [1.613,2.389,9.824],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [7,5,2],
      [5,7,6],
      [9,0,3],
      [0,9,8],
      [9,3,5],
      [5,6,9],
      [1,10,2],
      [7,2,10],
      [4,11,10],
      [10,1,4],
      [0,8,4],
      [11,4,8],
      [6,7,10],
      [10,11,6],
      [11,8,9],
      [9,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.484,-3.689],[3.791,1.112]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.27,0.62],[4.46,6.44,0.62]],
    depth: 0.41,
    arch: 0,
    crown: 7.08,
    sill: false,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "verversstraat-24-amsterdam",
  name: "Verversstraat 24 (Amsterdam)",
  description: "Verversstraat 24 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005281?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
