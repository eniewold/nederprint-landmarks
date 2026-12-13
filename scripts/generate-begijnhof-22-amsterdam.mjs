// Begijnhof 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175519",
  origin: [121125.35,486993.44],
  groundHeight: 43.203,
  groundSamplePoints: [[6.429,-2.061],[6.242,-3.529],[6.616,-0.592],[7.471,-2.193]],
  groundNapM: 0.213,
  parts: [
  {
    vertices: [
      [-4.283,4.502,-0.55],
      [5.461,1.036,-0.55],
      [4.713,-4.837,-0.55],
      [2.764,-4.026,-0.55],
      [-6.148,-0.421,-0.55],
      [5.098,-1.815,-0.55],
      [-5.214,2.044,-0.55],
      [5.461,1.036,8.772],
      [-4.283,4.502,8.999],
      [-5.214,2.044,13.231],
      [2.764,-4.026,9.245],
      [4.713,-4.837,9.148],
      [5.098,-1.815,13.28],
      [-6.148,-0.421,9.554],
    ],
    faces: [
      [3,1,5],
      [5,2,3],
      [3,4,6],
      [1,6,0],
      [1,3,6],
      [0,8,7],
      [7,1,0],
      [8,0,6],
      [6,9,8],
      [11,3,2],
      [3,11,10],
      [5,12,11],
      [11,2,5],
      [13,6,4],
      [6,13,9],
      [10,4,3],
      [4,10,13],
      [1,7,5],
      [12,5,7],
      [10,9,13],
      [10,11,12],
      [9,10,12],
      [7,8,12],
      [9,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.716,-4.827],[5.464,1.047]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.04,0.627],[4.23,6.16,0.627],[7.17,9.11,0.627]],
    depth: 0.41,
    arch: 0,
    crown: 9.75,
    sill: false,
    ledge: 3.56,
    top: {"center":2.96,"width":4.84,"peak":13.07,"eave":9.6,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.28,4.513],[-6.145,-0.411]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.2,0.571],[4.39,6.5,0.571],[7.51,9.61,0.571]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-22-amsterdam",
  name: "Begijnhof 22 (Amsterdam)",
  description: "Begijnhof 22 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
