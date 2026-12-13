// Pand 12175994 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175994",
  origin: [121122.17,486240.67],
  groundHeight: 43.818,
  groundSamplePoints: [[-0.778,-3.468],[0.663,-3.789],[-2.22,-3.146],[-1.007,-4.492]],
  groundNapM: 0.828,
  parts: [
  {
    vertices: [
      [-2.409,2.809,-0.55],
      [3.357,1.528,-0.55],
      [2.399,-2.78,-0.55],
      [-2.972,-1.583,-0.55],
      [-2.945,-1.378,-0.55],
      [-3.327,-1.315,-0.55],
      [2.399,-2.78,3.927],
      [3.357,1.528,3.971],
      [-3.327,-1.315,4.005],
      [-2.945,-1.378,4.0],
      [-2.972,-1.583,3.998],
      [-2.409,2.809,4.047],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [1,7,6],
      [6,2,1],
      [9,5,4],
      [5,9,8],
      [10,4,3],
      [4,10,9],
      [8,0,5],
      [0,8,11],
      [6,3,2],
      [3,6,10],
      [0,11,7],
      [7,1,0],
      [10,6,9],
      [11,8,9],
      [7,9,6],
      [7,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.368,-1.507],[2.399,-2.793]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.27,0.626]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.357,1.516],[-2.409,2.797]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.3,0.626]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.409,2.797],[-3.368,-1.507]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.33,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175994-amsterdam",
  name: "Pand 12175994 (Amsterdam)",
  description: "Pand 12175994 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
