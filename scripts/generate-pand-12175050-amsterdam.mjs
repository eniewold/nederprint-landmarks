// Pand 12175050 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175050",
  origin: [121064.94,488369.39],
  groundHeight: 44.992,
  groundSamplePoints: [[-2.006,-2.159],[-1.311,-2.803],[-2.701,-1.514],[-2.72,-2.929]],
  groundNapM: 2.002,
  parts: [
  {
    vertices: [
      [2.483,-0.095,-0.55],
      [0.302,-2.447,-0.55],
      [-2.478,0.131,-0.55],
      [-0.311,2.467,-0.55],
      [0.302,-2.447,2.849],
      [2.483,-0.095,3.431],
      [-0.311,2.467,3.322],
      [-2.478,0.131,2.744],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-2.478,0.12],[0.302,-2.458]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.18,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.302,-2.458],[2.483,-0.107]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.3,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175050-amsterdam",
  name: "Pand 12175050 (Amsterdam)",
  description: "Pand 12175050 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
