// Pand 12177212 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177212",
  origin: [121024.94,487743.13],
  groundHeight: 43.865,
  groundSamplePoints: [[-2.926,1.675],[-1.865,3.53],[-3.988,-0.181],[-3.838,2.196]],
  groundNapM: 0.875,
  parts: [
  {
    vertices: [
      [-0.362,-4.709,-0.55],
      [-3.877,-2.699,-0.55],
      [0.368,4.723,-0.55],
      [3.879,2.711,-0.55],
      [-3.877,-2.699,3.0],
      [-0.362,-4.709,3.01],
      [3.879,2.711,2.963],
      [0.368,4.723,2.953],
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
    line: [[0.368,4.716],[-3.877,-2.707]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.28,0.51]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.363,-4.716],[3.878,2.704]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.29,0.51]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.877,-2.707],[-0.363,-4.716]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.32,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177212-amsterdam",
  name: "Pand 12177212 (Amsterdam)",
  description: "Pand 12177212 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
