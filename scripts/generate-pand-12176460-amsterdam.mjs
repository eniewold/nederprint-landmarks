// Pand 12176460 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176460",
  origin: [120889.88,486675.31],
  groundHeight: 43.39,
  groundSamplePoints: [[-2.325,-2.529],[-4.719,-0.333],[0.068,-4.725],[-3.035,-3.303]],
  groundNapM: 0.4,
  parts: [
  {
    vertices: [
      [6.17,-2.845,-0.55],
      [3.373,-5.942,-0.55],
      [-6.2,2.842,-0.55],
      [-3.324,5.889,-0.55],
      [3.373,-5.942,3.344],
      [6.17,-2.845,3.464],
      [-3.324,5.889,3.535],
      [-6.2,2.842,3.415],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.199,2.858],[3.374,-5.927]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,2.69,0.534]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.323,5.904],[-6.199,2.858]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.76,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176460-amsterdam",
  name: "Pand 12176460 (Amsterdam)",
  description: "Pand 12176460 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
