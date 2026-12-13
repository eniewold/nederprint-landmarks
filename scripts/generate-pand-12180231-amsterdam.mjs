// Pand 12180231 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180231",
  origin: [121490.07,486365.1],
  groundHeight: 43.717,
  groundSamplePoints: [[0.763,3.263],[-1.068,3.698],[2.595,2.828],[1.006,4.284]],
  groundNapM: 0.727,
  parts: [
  {
    vertices: [
      [3.196,-2.802,-0.55],
      [-4.094,-1.07,-0.55],
      [-3.213,2.831,-0.55],
      [4.114,1.092,-0.55],
      [-4.094,-1.07,3.293],
      [3.196,-2.802,3.307],
      [4.114,1.092,3.286],
      [-3.213,2.831,3.271],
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
    line: [[4.115,1.079],[-3.212,2.819]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.6,0.576]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.094,-1.082],[3.197,-2.814]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.61,0.574]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.197,-2.814],[4.115,1.079]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.61,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180231-amsterdam",
  name: "Pand 12180231 (Amsterdam)",
  description: "Pand 12180231 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
