// Pand 12174136 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174136",
  origin: [120729.33,487413.31],
  groundHeight: 44.195,
  groundSamplePoints: [[-3.058,0.182],[-2.981,1.472],[-3.137,-1.108],[-4.107,0.245]],
  groundNapM: 1.205,
  parts: [
  {
    vertices: [
      [-1.553,2.689,-0.55],
      [1.868,2.484,-0.55],
      [1.559,-2.677,-0.55],
      [-1.865,-2.47,-0.55],
      [1.868,2.484,2.784],
      [-1.553,2.689,2.842],
      [1.559,-2.677,2.817],
      [-1.865,-2.47,2.874],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.555,2.68],[-1.867,-2.479]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.16,0.562]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.867,-2.479],[1.557,-2.685]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.15,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174136-amsterdam",
  name: "Pand 12174136 (Amsterdam)",
  description: "Pand 12174136 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
