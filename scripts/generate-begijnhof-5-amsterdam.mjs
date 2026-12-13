// Begijnhof 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571517",
  origin: [121166.58,486974.49],
  groundHeight: 43.181,
  groundSamplePoints: [[-5.639,0.954],[-5.429,2.204],[-5.85,-0.297],[-6.675,1.128]],
  groundNapM: 0.191,
  parts: [
  {
    vertices: [
      [4.462,0.26,-0.55],
      [3.689,-3.346,-0.55],
      [-4.731,-1.783,-0.55],
      [-4.728,-1.667,-0.55],
      [-3.89,3.221,-0.55],
      [4.761,1.872,-0.55],
      [4.291,-0.537,-0.55],
      [-4.126,1.845,-0.55],
      [4.462,0.26,12.122],
      [4.761,1.872,9.557],
      [-4.731,-1.783,9.134],
      [3.689,-3.346,9.0],
      [-4.126,1.845,14.767],
      [-4.126,1.845,11.875],
      [-4.728,-1.667,9.309],
      [-3.89,3.221,9.692],
      [4.291,-0.537,13.396],
      [-3.669,0.82,13.34],
    ],
    faces: [
      [3,1,2],
      [6,3,7],
      [0,4,5],
      [7,0,6],
      [1,3,6],
      [4,0,7],
      [5,9,0],
      [8,0,9],
      [11,2,1],
      [2,11,10],
      [14,7,3],
      [13,14,12],
      [7,14,13],
      [15,4,7],
      [7,13,15],
      [10,3,2],
      [3,10,14],
      [0,8,6],
      [16,6,8],
      [4,15,9],
      [9,5,4],
      [12,17,13],
      [6,16,11],
      [11,1,6],
      [9,15,8],
      [16,8,17],
      [13,17,8],
      [15,13,8],
      [11,16,17],
      [17,12,14],
      [14,10,11],
      [11,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.887,3.231],[-4.729,-1.772]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.27,0.552],[4.46,6.63,0.552],[7.64,9.81,0.552]],
    depth: 0.41,
    arch: 0,
    crown: 10.45,
    sill: false,
    ledge: 3.79,
    top: {"center":2.54,"width":3.99,"peak":13.05,"eave":10.3,"form":"tuit","depth":0.17},
  },
  {
    line: [[3.692,-3.335],[4.764,1.883]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.22,0.577],[4.41,6.52,0.577],[7.53,9.65,0.577]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-5-amsterdam",
  name: "Begijnhof 5 (Amsterdam)",
  description: "Begijnhof 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
