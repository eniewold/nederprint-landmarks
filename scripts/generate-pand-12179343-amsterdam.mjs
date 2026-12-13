// Pand 12179343 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179343",
  origin: [121382.67,486394.23],
  groundHeight: 43.736,
  groundSamplePoints: [[0.762,3.444],[-0.982,3.831],[2.506,3.057],[0.989,4.469]],
  groundNapM: 0.746,
  parts: [
  {
    vertices: [
      [-3.019,2.905,-0.55],
      [3.959,1.359,-0.55],
      [2.981,-2.906,-0.55],
      [-3.959,-1.332,-0.55],
      [2.981,-2.906,3.324],
      [3.959,1.359,3.288],
      [-3.019,2.905,3.312],
      [-3.959,-1.332,3.348],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,6,5],
      [5,1,0],
      [1,5,2],
      [4,2,5],
      [6,0,3],
      [3,7,6],
      [4,3,2],
      [3,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.958,1.352],[-3.019,2.9]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.62,0.55]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.959,-1.338],[2.981,-2.912]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.65,0.548]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.981,-2.912],[3.958,1.352]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.62,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.019,2.9],[-3.959,-1.338]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.64,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179343-amsterdam",
  name: "Pand 12179343 (Amsterdam)",
  description: "Pand 12179343 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
