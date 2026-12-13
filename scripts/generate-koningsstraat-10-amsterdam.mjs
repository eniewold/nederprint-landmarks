// Koningsstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181819",
  origin: [121903.52,487289.93],
  groundHeight: 44.933,
  groundSamplePoints: [[2.302,2.603],[1.183,3.656],[3.421,1.55],[3.022,3.368]],
  groundNapM: 1.943,
  parts: [
  {
    vertices: [
      [-3.405,1.023,-0.55],
      [-0.862,3.725,-0.55],
      [3.615,-0.486,-0.55],
      [0.296,-3.91,-0.55],
      [-2.175,-0.618,-0.55],
      [1.025,1.951,-0.55],
      [1.675,1.339,-0.55],
      [-1.345,-1.723,-0.55],
      [-3.405,1.023,8.798],
      [-2.175,-0.618,4.046],
      [-2.175,-0.618,8.814],
      [0.543,2.219,4.056],
      [0.543,2.219,8.74],
      [-1.345,-1.723,2.775],
      [0.296,-3.91,2.907],
      [1.025,1.951,3.559],
      [1.025,1.951,8.74],
      [-0.862,3.725,8.728],
      [3.615,-0.486,2.853],
      [1.675,1.339,2.727],
    ],
    faces: [
      [5,0,1],
      [2,7,6],
      [7,2,3],
      [0,5,4],
      [4,6,7],
      [6,4,5],
      [9,0,4],
      [9,10,8],
      [0,9,8],
      [11,12,9],
      [10,9,12],
      [13,7,3],
      [3,14,13],
      [16,11,15],
      [11,16,12],
      [1,17,15],
      [15,5,1],
      [16,15,17],
      [17,1,0],
      [0,8,17],
      [2,18,3],
      [14,3,18],
      [13,4,7],
      [4,13,9],
      [5,15,19],
      [19,6,5],
      [6,19,2],
      [18,2,19],
      [12,16,17],
      [8,10,12],
      [12,17,8],
      [9,13,19],
      [15,11,9],
      [9,19,15],
      [13,14,18],
      [18,19,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.615,-0.486],[-0.861,3.726]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.15,0.643]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
    top: {"center":3.07,"width":5.07,"peak":8.77,"eave":2.64,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "koningsstraat-10-amsterdam",
  name: "Koningsstraat 10 (Amsterdam)",
  description: "Koningsstraat 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004036?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
