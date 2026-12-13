// Pand 12175866 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175866",
  origin: [121128.79,488565.83],
  groundHeight: 44.604,
  groundSamplePoints: [[-3.187,0.262],[-3.271,-0.776],[-3.103,1.3],[-4.233,0.347]],
  groundNapM: 1.614,
  parts: [
  {
    vertices: [
      [-2.011,-1.931,-0.55],
      [-1.677,2.221,-0.55],
      [2.012,1.921,-0.55],
      [1.674,-2.24,-0.55],
      [-1.677,2.221,2.653],
      [-2.011,-1.931,2.614],
      [2.012,1.921,2.892],
      [1.674,-2.24,2.853],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-1.673,2.229],[-2.009,-1.923]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.98,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.678,-2.231],[2.015,1.93]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.17,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.015,1.93],[-1.673,2.229]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.03,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175866-amsterdam",
  name: "Pand 12175866 (Amsterdam)",
  description: "Pand 12175866 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
