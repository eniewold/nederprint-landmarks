// Rozenstraat 34–36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173999",
  origin: [120572.28,487381.49],
  groundHeight: 43.265,
  groundSamplePoints: [[-2.349,5.731],[-1.124,6.222],[-3.574,5.239],[-2.74,6.705]],
  groundNapM: 0.275,
  parts: [
  {
    vertices: [
      [0.284,5.319,-0.55],
      [0.397,5.365,-0.55],
      [0.604,5.449,-0.55],
      [4.286,-3.426,-0.55],
      [-0.559,-5.525,-0.55],
      [-4.296,3.482,-0.55],
      [-0.559,-5.525,8.309],
      [4.286,-3.426,8.415],
      [0.397,5.365,8.201],
      [0.284,5.319,8.199],
      [-4.296,3.482,8.097],
      [0.604,5.449,8.206],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,1],
      [6,4,3],
      [3,7,6],
      [0,9,1],
      [8,1,9],
      [10,5,4],
      [4,6,10],
      [2,11,3],
      [7,3,11],
      [5,10,0],
      [9,0,10],
      [1,8,2],
      [11,2,8],
      [6,7,9],
      [9,10,6],
      [11,8,7],
      [9,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.604,5.461],[-4.296,3.495]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.34,0.573],[5.42,7.45,0.573]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.09,
    sill: true,
    ledge: 4.86,
  },
  {
    line: [[-0.559,-5.512],[4.286,-3.414]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.44,0.573],[5.52,7.64,0.573]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenstraat-3436-amsterdam",
  name: "Rozenstraat 34–36 (Amsterdam)",
  description: "Rozenstraat 34–36 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004425?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
