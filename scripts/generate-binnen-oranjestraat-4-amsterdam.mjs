// Binnen Oranjestraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177589",
  origin: [120960.18,488398.82],
  groundHeight: 44.772,
  groundSamplePoints: [[2.209,2.367],[0.936,3.556],[3.482,1.179],[2.925,3.135]],
  groundNapM: 1.782,
  parts: [
  {
    vertices: [
      [-3.836,1.009,-0.55],
      [-1.258,3.761,-0.55],
      [3.834,-0.993,-0.55],
      [1.28,-3.767,-0.55],
      [-0.51,3.062,-0.55],
      [2.923,-0.143,-0.55],
      [0.392,-2.938,-0.55],
      [-3.106,0.328,-0.55],
      [-1.258,3.761,10.28],
      [-3.836,1.009,10.302],
      [-3.106,0.328,11.733],
      [0.392,-2.938,11.647],
      [-0.51,3.062,11.746],
      [1.28,-3.767,9.775],
      [3.834,-0.993,9.745],
      [2.923,-0.143,11.662],
    ],
    faces: [
      [7,1,4],
      [6,2,3],
      [5,7,4],
      [1,7,0],
      [2,6,5],
      [7,5,6],
      [8,1,0],
      [0,9,8],
      [9,0,7],
      [7,10,9],
      [11,7,6],
      [7,11,10],
      [1,8,4],
      [12,4,8],
      [2,14,3],
      [13,3,14],
      [4,12,15],
      [15,5,4],
      [13,6,3],
      [6,13,11],
      [5,15,14],
      [14,2,5],
      [12,8,9],
      [9,10,12],
      [10,11,15],
      [15,12,10],
      [11,13,14],
      [14,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.28,-3.771],[3.833,-0.996]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.3,0.72],[4.49,6.68,0.65],[7.69,9.89,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.53,
    sill: false,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-oranjestraat-4-amsterdam",
  name: "Binnen Oranjestraat 4 (Amsterdam)",
  description: "Binnen Oranjestraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02378/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002942?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
