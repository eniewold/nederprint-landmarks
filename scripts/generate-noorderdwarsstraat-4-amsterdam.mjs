// Noorderdwarsstraat 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179199",
  origin: [121393.04,486076.33],
  groundHeight: 43.863,
  groundSamplePoints: [[4.146,-0.944],[4.424,0.219],[3.867,-2.108],[5.167,-1.189]],
  groundNapM: 0.873,
  parts: [
  {
    vertices: [
      [-2.308,2.979,-0.55],
      [3.39,1.711,-0.55],
      [2.275,-2.944,-0.55],
      [-3.347,-1.693,-0.55],
      [2.504,-1.99,-0.55],
      [-3.102,-0.593,-0.55],
      [3.39,1.711,14.202],
      [-2.308,2.979,14.31],
      [-3.102,-0.593,14.202],
      [-3.347,-1.693,10.779],
      [2.275,-2.944,11.11],
      [2.504,-1.99,14.091],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [9,5,3],
      [5,9,8],
      [9,3,2],
      [2,10,9],
      [4,11,10],
      [10,2,4],
      [1,6,11],
      [11,4,1],
      [10,8,9],
      [8,10,11],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.276,-2.957],[3.39,1.697]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.28,3.6,0.519],[4.65,6.87,0.519],[7.77,9.98,0.519],[10.88,13.1,0.519]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.02,
    sill: true,
    ledge: 4.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "noorderdwarsstraat-4-amsterdam",
  name: "Noorderdwarsstraat 4 (Amsterdam)",
  description: "Noorderdwarsstraat 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01056/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003888?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
