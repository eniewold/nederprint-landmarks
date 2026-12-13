// Pand 12173749 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173749",
  origin: [120640.74,488611.41],
  groundHeight: 44.019,
  groundSamplePoints: [[1.105,2.709],[0.398,2.996],[1.813,2.423],[1.5,3.682]],
  groundNapM: 1.029,
  parts: [
  {
    vertices: [
      [-0.816,2.035,-0.55],
      [2.013,0.889,-0.55],
      [0.882,-2.011,-0.55],
      [-2.051,-0.854,-0.55],
      [2.013,0.889,15.651],
      [-0.816,2.035,18.022],
      [0.882,-2.011,15.753],
      [-2.051,-0.854,18.205],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.013,0.885],[-0.816,2.031]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.08,0.72],[4.27,6.34,0.65],[7.35,9.43,0.65],[10.44,12.51,0.65],[13.52,15.59,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.052,-0.857],[0.882,-2.014]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.1,0.72],[4.29,6.38,0.65],[7.39,9.47,0.65],[10.48,12.57,0.65],[13.58,15.67,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.882,-2.014],[2.013,0.885]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.05,0.72],[4.24,6.27,0.65],[7.28,9.32,0.65],[10.33,12.36,0.65],[13.37,15.41,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173749-amsterdam",
  name: "Pand 12173749 (Amsterdam)",
  description: "Pand 12173749 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
