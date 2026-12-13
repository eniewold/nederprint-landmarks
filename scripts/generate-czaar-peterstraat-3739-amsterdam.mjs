// Czaar Peterstraat 37–39 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180733",
  origin: [123662.68,486873.42],
  groundHeight: 43.837,
  groundSamplePoints: [[-5.117,5.138],[-7.95,2.32],[-2.284,7.957],[-5.858,5.882]],
  groundNapM: 0.847,
  parts: [
  {
    vertices: [
      [1.502,9.828,-0.55],
      [10.021,1.263,-0.55],
      [5.94,-2.771,-0.55],
      [5.305,-2.132,-0.55],
      [1.86,-5.557,-0.55],
      [2.509,-6.21,-0.55],
      [-1.311,-10.01,-0.55],
      [-9.83,-1.447,-0.55],
      [2.509,-6.21,14.39],
      [1.86,-5.557,14.39],
      [-1.311,-10.01,14.393],
      [5.305,-2.132,14.387],
      [10.021,1.263,14.384],
      [1.502,9.828,14.39],
      [-9.83,-1.447,14.4],
      [5.94,-2.771,14.387],
    ],
    faces: [
      [3,1,2],
      [4,5,6],
      [3,7,0],
      [1,3,0],
      [7,4,6],
      [7,3,4],
      [9,8,4],
      [5,4,8],
      [8,6,5],
      [6,8,10],
      [11,4,3],
      [4,11,9],
      [0,13,12],
      [12,1,0],
      [7,14,13],
      [13,0,7],
      [10,7,6],
      [7,10,14],
      [11,3,2],
      [2,15,11],
      [12,2,1],
      [2,12,15],
      [10,8,9],
      [13,14,11],
      [15,12,11],
      [10,9,14],
      [13,11,12],
      [9,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.888,-5.539],[5.276,-2.169]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.71,0.518],[3.9,5.59,0.518],[6.6,8.3,0.518],[9.31,11.0,0.518],[12.01,13.71,0.518]],
    depth: 0.41,
    arch: 0,
    crown: 14.35,
    sill: false,
    ledge: 3.23,
    step: 0.83,
  },
  {
    line: [[1.501,9.818],[-9.831,-1.456]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.71,0.689],[3.9,5.59,0.65],[6.6,8.3,0.65],[9.31,11.01,0.65],[12.02,13.71,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-3739-amsterdam",
  name: "Czaar Peterstraat 37–39 (Amsterdam)",
  description: "Czaar Peterstraat 37–39 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
