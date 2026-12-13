// Lijnbaansgracht 91 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174839",
  origin: [120316.56,487573.81],
  groundHeight: 43.405,
  groundSamplePoints: [[2.424,-4.459],[2.567,-4.899],[2.281,-4.019],[1.426,-4.784]],
  groundNapM: 0.415,
  parts: [
  {
    vertices: [
      [-11.263,1.328,-0.55],
      [7.498,7.426,-0.55],
      [10.384,-0.709,-0.55],
      [2.741,-3.246,-0.55],
      [2.788,-3.379,-0.55],
      [-8.536,-7.061,-0.55],
      [10.384,-0.709,3.735],
      [7.498,7.426,3.846],
      [-11.263,1.328,3.823],
      [-8.536,-7.061,3.708],
      [-1.078,1.717,4.026],
      [-1.078,1.717,3.799],
      [-0.622,-0.707,3.766],
      [-0.622,-0.707,5.002],
      [2.741,-3.246,3.724],
      [1.456,0.372,4.831],
      [1.456,0.372,3.774],
      [0.749,2.364,3.801],
      [0.749,2.364,3.99],
      [1.482,-0.167,5.039],
      [1.482,-0.167,3.767],
      [2.788,-3.379,3.723],
    ],
    faces: [
      [3,0,1],
      [1,2,3],
      [3,4,5],
      [0,3,5],
      [1,7,6],
      [6,2,1],
      [9,0,5],
      [0,9,8],
      [0,8,1],
      [7,1,8],
      [10,11,12],
      [12,13,10],
      [14,3,2],
      [2,6,14],
      [17,18,16],
      [15,16,18],
      [11,10,18],
      [18,17,11],
      [16,15,20],
      [19,20,15],
      [13,12,20],
      [20,19,13],
      [3,14,21],
      [21,4,3],
      [9,5,4],
      [4,21,9],
      [18,10,15],
      [19,15,13],
      [10,13,15],
      [9,12,8],
      [11,8,12],
      [14,6,20],
      [9,21,12],
      [20,12,14],
      [8,11,7],
      [14,12,21],
      [17,7,11],
      [20,6,16],
      [7,17,16],
      [7,16,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.54,-7.051],[3.422,-3.162]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.04,0.518]],
    depth: 0.41,
    arch: 0.35,
    crown: 3.68,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-91-amsterdam",
  name: "Lijnbaansgracht 91 (Amsterdam)",
  description: "Lijnbaansgracht 91 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
