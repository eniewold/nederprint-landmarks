// Pand 12176242 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176242",
  origin: [121063.71,486516.5],
  groundHeight: 43.572,
  groundSamplePoints: [[2.319,2.471],[3.772,1.104],[0.867,3.837],[3.039,3.235]],
  groundNapM: 0.582,
  parts: [
  {
    vertices: [
      [1.507,-4.226,-0.55],
      [-4.303,1.24,-0.55],
      [-1.511,4.206,-0.55],
      [4.299,-1.26,-0.55],
      [1.507,-4.226,3.565],
      [4.299,-1.26,3.566],
      [-1.511,4.206,3.459],
      [-4.303,1.24,3.458],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,3],
      [5,3,6],
      [7,2,1],
      [2,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.299,-1.246],[-1.511,4.221]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.8,0.603]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.511,4.221],[-4.303,1.254]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.79,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176242-amsterdam",
  name: "Pand 12176242 (Amsterdam)",
  description: "Pand 12176242 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
