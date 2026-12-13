// Korte Keizersdwarsstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182797",
  origin: [122021.24,487181.92],
  groundHeight: 44.912,
  groundSamplePoints: [[-4.05,3.937],[-5.01,3.185],[-3.09,4.689],[-4.698,4.763]],
  groundNapM: 1.922,
  parts: [
  {
    vertices: [
      [0.465,-3.632,-0.55],
      [-5.138,1.369,-0.55],
      [-1.298,4.378,-0.55],
      [5.141,-1.369,-0.55],
      [1.301,-4.377,-0.55],
      [1.061,-4.201,-0.55],
      [1.301,-4.377,8.564],
      [5.141,-1.369,8.536],
      [1.061,-4.201,8.562],
      [0.465,-3.632,8.556],
      [-1.298,4.378,8.473],
      [-5.138,1.369,8.501],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [3,5,0],
      [3,0,2],
      [7,4,3],
      [4,7,6],
      [8,5,4],
      [4,6,8],
      [9,0,5],
      [5,8,9],
      [2,10,3],
      [7,3,10],
      [1,11,10],
      [10,2,1],
      [11,1,0],
      [0,9,11],
      [7,10,9],
      [8,6,7],
      [11,9,10],
      [9,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.301,-4.377],[5.141,-1.368]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.62,0.53],[3.81,5.33,0.53],[6.34,7.86,0.53]],
    depth: 0.41,
    arch: 0,
    crown: 8.5,
    sill: false,
    ledge: 3.14,
  },
  {
    line: [[-1.298,4.378],[-5.137,1.37]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.6,0.53],[3.79,5.29,0.53],[6.3,7.8,0.53]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-keizersdwarsstraat-8-amsterdam",
  name: "Korte Keizersdwarsstraat 8 (Amsterdam)",
  description: "Korte Keizersdwarsstraat 8 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004073?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
