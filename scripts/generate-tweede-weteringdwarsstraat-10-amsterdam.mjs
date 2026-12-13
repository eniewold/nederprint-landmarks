// Tweede Weteringdwarsstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177612",
  origin: [121001.21,486073.84],
  groundHeight: 43.857,
  groundSamplePoints: [[0.978,4.705],[2.598,4.353],[-0.642,5.058],[1.201,5.731]],
  groundNapM: 0.867,
  parts: [
  {
    vertices: [
      [2.583,-4.045,-0.55],
      [-3.917,-2.741,-0.55],
      [-2.55,4.086,-0.55],
      [3.931,2.677,-0.55],
      [0.827,3.351,-0.55],
      [-0.537,-3.418,-0.55],
      [0.827,3.351,10.976],
      [-2.55,4.086,6.4],
      [3.931,2.677,6.8],
      [-3.917,-2.741,6.361],
      [-0.537,-3.418,10.928],
      [2.583,-4.045,6.743],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,11],
      [11,0,3],
      [9,2,1],
      [2,9,7],
      [11,5,0],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.931,2.681],[-2.549,4.091]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.01,0.51],[5.09,6.81,0.51]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.45,
    sill: true,
    ledge: 4.53,
  },
  {
    line: [[-3.917,-2.736],[2.584,-4.039]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.97,0.51],[5.05,6.75,0.51]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringdwarsstraat-10-amsterdam",
  name: "Tweede Weteringdwarsstraat 10 (Amsterdam)",
  description: "Tweede Weteringdwarsstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00538/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002601?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
