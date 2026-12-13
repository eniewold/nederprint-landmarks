// Pand 12169766 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169766",
  origin: [123649.57,486881.97],
  groundHeight: 43.729,
  groundSamplePoints: [[-2.846,2.855],[-3.345,2.359],[-2.347,3.352],[-3.587,3.599]],
  groundNapM: 0.739,
  parts: [
  {
    vertices: [
      [2.885,-0.899,-0.55],
      [0.889,-2.886,-0.55],
      [-2.892,0.915,-0.55],
      [-0.896,2.901,-0.55],
      [0.889,-2.886,2.407],
      [2.885,-0.899,2.399],
      [-0.896,2.901,2.454],
      [-2.892,0.915,2.462],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-0.896,2.891],[-2.892,0.905]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.77,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12169766-amsterdam",
  name: "Pand 12169766 (Amsterdam)",
  description: "Pand 12169766 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01995/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
