// Pand 12571516 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571516",
  origin: [121167.19,486977.77],
  groundHeight: 43.135,
  groundSamplePoints: [[-5.446,1.256],[-6.485,1.407],[-5.501,0.875],[-6.54,1.026]],
  groundNapM: 0.145,
  parts: [
  {
    vertices: [
      [4.151,-1.408,-0.55],
      [-4.279,-0.093,-0.55],
      [-4.057,1.433,-0.55],
      [4.365,0.008,-0.55],
      [-4.279,-0.093,7.952],
      [4.151,-1.408,7.828],
      [4.365,0.008,7.744],
      [-4.057,1.433,7.862],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.365,0.008],[-4.057,1.433]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.6,0.509],[4.79,7.12,0.509]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12571516-amsterdam",
  name: "Pand 12571516 (Amsterdam)",
  description: "Pand 12571516 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
