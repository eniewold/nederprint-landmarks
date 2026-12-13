// Pand 12176406 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176406",
  origin: [120933.94,486638.92],
  groundHeight: 43.716,
  groundSamplePoints: [[2.186,2.205],[3.455,1.051],[0.917,3.359],[2.892,2.981]],
  groundNapM: 0.726,
  parts: [
  {
    vertices: [
      [0.94,-3.376,-0.55],
      [-3.318,0.657,-0.55],
      [-3.131,0.852,-0.55],
      [-3.424,1.143,-0.55],
      [-1.26,3.499,-0.55],
      [3.815,-1.117,-0.55],
      [0.94,-3.376,3.109],
      [3.815,-1.117,3.064],
      [-1.26,3.499,2.966],
      [-3.424,1.143,3.013],
      [-3.131,0.852,3.019],
      [-3.318,0.657,3.023],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [2,5,0],
      [5,2,4],
      [7,0,5],
      [0,7,6],
      [4,8,5],
      [7,5,8],
      [9,3,2],
      [2,10,9],
      [10,2,1],
      [1,11,10],
      [8,4,3],
      [3,9,8],
      [11,1,0],
      [0,6,11],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.815,-1.102],[-1.26,3.514]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.31,0.528]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.613,0.952],[0.94,-3.362]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.35,0.651]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.26,3.514],[-3.613,0.952]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.31,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176406-amsterdam",
  name: "Pand 12176406 (Amsterdam)",
  description: "Pand 12176406 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
