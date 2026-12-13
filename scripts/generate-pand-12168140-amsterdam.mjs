// Pand 12168140 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168140",
  origin: [121150.82,487972.87],
  groundHeight: 44.104,
  groundSamplePoints: [[-3.437,1.933],[-2.807,3.143],[-4.067,0.723],[-4.369,2.418]],
  groundNapM: 1.114,
  parts: [
  {
    vertices: [
      [2.313,-1.24,-0.55],
      [0.914,-3.695,-0.55],
      [-3.499,-1.116,-0.55],
      [-3.32,-0.774,-0.55],
      [-3.107,-0.903,-0.55],
      [-1.753,1.037,-0.55],
      [-3.499,-1.116,2.731],
      [0.914,-3.695,2.735],
      [2.313,-1.24,2.899],
      [-1.753,1.037,2.89],
      [-3.32,-0.774,2.753],
      [-3.107,-0.903,2.753],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [1,5,0],
      [5,1,4],
      [6,2,1],
      [1,7,6],
      [5,9,0],
      [8,0,9],
      [6,3,2],
      [3,6,10],
      [3,10,11],
      [11,4,3],
      [11,5,4],
      [5,11,9],
      [0,8,7],
      [7,1,0],
      [10,6,11],
      [8,9,7],
      [7,11,6],
      [11,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.753,1.037],[-3.107,-0.903]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.11,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.914,-3.695],[2.313,-1.24]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.1,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.5,-1.11],[0.912,-3.688]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.08,0.556]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12168140-amsterdam",
  name: "Pand 12168140 (Amsterdam)",
  description: "Pand 12168140 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
