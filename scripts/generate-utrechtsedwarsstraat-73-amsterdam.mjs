// Utrechtsedwarsstraat 73 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182670",
  origin: [121775.36,486079.84],
  groundHeight: 44.455,
  groundSamplePoints: [[1.026,-3.658],[2.549,-3.23],[-0.497,-4.085],[1.31,-4.669]],
  groundNapM: 1.465,
  parts: [
  {
    vertices: [
      [2.386,3.206,-0.55],
      [3.707,-1.501,-0.55],
      [-2.384,-3.211,-0.55],
      [-3.704,1.497,-0.55],
      [3.107,0.639,-0.55],
      [-3.018,-0.953,-0.55],
      [-2.384,-3.211,9.702],
      [3.707,-1.501,9.796],
      [-3.018,-0.953,12.298],
      [2.386,3.206,9.267],
      [-3.704,1.497,9.445],
      [3.107,0.639,12.256],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [6,2,1],
      [1,7,6],
      [6,5,2],
      [5,6,8],
      [3,10,9],
      [9,0,3],
      [10,3,5],
      [5,8,10],
      [4,11,7],
      [7,1,4],
      [0,9,4],
      [11,4,9],
      [6,11,8],
      [11,6,7],
      [10,8,9],
      [11,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.385,-3.213],[3.707,-1.503]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.71,0.655],[4.79,6.75,0.58],[7.65,9.62,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.26,
    sill: true,
    ledge: 4.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsedwarsstraat-73-amsterdam",
  name: "Utrechtsedwarsstraat 73 (Amsterdam)",
  description: "Utrechtsedwarsstraat 73 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track06_Sphere_00054/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
