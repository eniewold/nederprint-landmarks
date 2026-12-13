// Keerpunt 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175768",
  origin: [121109.15,488639.05],
  groundHeight: 44.571,
  groundSamplePoints: [[-3.003,0.3],[-2.911,1.235],[-3.096,-0.635],[-4.048,0.403]],
  groundNapM: 1.581,
  parts: [
  {
    vertices: [
      [-1.847,-1.713,-0.55],
      [-1.477,2.028,-0.55],
      [1.836,1.699,-0.55],
      [1.468,-2.041,-0.55],
      [-1.477,2.028,2.798],
      [-1.847,-1.713,2.776],
      [1.836,1.699,2.763],
      [1.468,-2.041,2.741],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.47,-2.031],[1.839,1.709]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.07,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.839,1.709],[-1.475,2.037]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.09,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.845,-1.703],[1.47,-2.031]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.07,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.475,2.037],[-1.845,-1.703]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.1,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "keerpunt-1-amsterdam",
  name: "Keerpunt 1 (Amsterdam)",
  description: "Keerpunt 1 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005462?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
