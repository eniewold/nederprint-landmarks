// Pand 12173090 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173090",
  origin: [120783.35,488348.25],
  groundHeight: 43.723,
  groundSamplePoints: [[-0.557,2.437],[0.662,2.717],[-1.775,2.157],[-0.792,3.461]],
  groundNapM: 0.733,
  parts: [
  {
    vertices: [
      [2.701,-0.559,-0.55],
      [-2.172,-1.679,-0.55],
      [-2.691,0.573,-0.55],
      [2.183,1.692,-0.55],
      [-2.172,-1.679,2.464],
      [2.701,-0.559,2.535],
      [2.183,1.692,2.352],
      [-2.691,0.573,2.281],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.7,-0.571],[2.182,1.681]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.72,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.173,-1.691],[2.7,-0.571]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.78,0.544]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173090-amsterdam",
  name: "Pand 12173090 (Amsterdam)",
  description: "Pand 12173090 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
