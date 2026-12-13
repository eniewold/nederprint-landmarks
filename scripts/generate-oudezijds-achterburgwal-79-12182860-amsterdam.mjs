// Oudezijds Achterburgwal 79 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182860",
  origin: [121766.81,487312.67],
  groundHeight: 43.264,
  groundSamplePoints: [[-2.306,-4.819],[-1.146,-5.502],[-3.466,-4.137],[-2.838,-5.725]],
  groundNapM: 0.274,
  parts: [
  {
    vertices: [
      [0.699,-5.021,-0.55],
      [-3.941,-2.292,-0.55],
      [-0.894,4.746,-0.55],
      [4.009,2.622,-0.55],
      [1.856,3.555,-0.55],
      [-1.503,-3.725,-0.55],
      [4.009,2.622,9.137],
      [1.856,3.555,13.225],
      [-3.941,-2.292,8.314],
      [-1.503,-3.725,13.083],
      [0.699,-5.021,8.645],
      [-0.894,4.746,8.14],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [11,2,1],
      [1,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.941,-2.291],[0.699,-5.021]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.37,0.583],[4.45,6.19,0.58],[7.09,8.83,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.47,
    sill: true,
    ledge: 3.89,
    top: {"center":2.69,"width":4.3,"peak":13.01,"eave":9.32,"form":"tuit","depth":0.17},
  },
  {
    line: [[4.009,2.623],[-0.895,4.746]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.55,0.579],[4.63,6.49,0.579],[7.39,9.26,0.579]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-79-12182860-amsterdam",
  name: "Oudezijds Achterburgwal 79 (Amsterdam)",
  description: "Oudezijds Achterburgwal 79 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004693?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
