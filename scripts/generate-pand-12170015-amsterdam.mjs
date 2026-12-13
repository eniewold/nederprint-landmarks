// Pand 12170015 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170015",
  origin: [120455.83,487278.61],
  groundHeight: 43.721,
  groundSamplePoints: [[1.195,-2.936],[0.018,-3.438],[2.372,-2.434],[1.606,-3.902]],
  groundNapM: 0.731,
  parts: [
  {
    vertices: [
      [1.706,2.674,-0.55],
      [3.022,-0.704,-0.55],
      [-1.688,-2.709,-0.55],
      [-3.034,0.671,-0.55],
      [-1.688,-2.709,3.117],
      [3.022,-0.704,2.921],
      [-3.034,0.671,3.007],
      [1.706,2.674,2.81],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [6,3,2],
      [2,4,6],
      [3,6,7],
      [7,0,3],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.689,-2.697],[3.021,-0.691]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.27,0.557]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.035,0.684],[-1.689,-2.697]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.34,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.021,-0.691],[1.706,2.686]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.18,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12170015-amsterdam",
  name: "Pand 12170015 (Amsterdam)",
  description: "Pand 12170015 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
