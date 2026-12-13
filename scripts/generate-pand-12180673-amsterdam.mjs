// Pand 12180673 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180673",
  origin: [123236.18,486353.71],
  groundHeight: 44.428,
  groundSamplePoints: [[-1.491,2.266],[-0.284,3.059],[-2.698,1.472],[-2.067,3.143]],
  groundNapM: 1.438,
  parts: [
  {
    vertices: [
      [-1.671,-2.726,-0.55],
      [-3.168,-0.45,-0.55],
      [1.662,2.724,-0.55],
      [3.158,0.446,-0.55],
      [-3.168,-0.45,2.419],
      [-1.671,-2.726,2.187],
      [3.158,0.446,2.432],
      [1.662,2.724,2.665],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [5,0,3],
      [3,6,5],
      [1,4,2],
      [7,2,4],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.665,2.724],[-3.164,-0.449]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.76,0.616]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180673-amsterdam",
  name: "Pand 12180673 (Amsterdam)",
  description: "Pand 12180673 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
