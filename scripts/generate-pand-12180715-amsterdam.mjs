// Pand 12180715 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180715",
  origin: [123673.53,486905.8],
  groundHeight: 43.679,
  groundSamplePoints: [[-2.846,2.858],[-2.347,3.355],[-3.346,2.362],[-3.587,3.603]],
  groundNapM: 0.689,
  parts: [
  {
    vertices: [
      [2.886,-0.904,-0.55],
      [0.888,-2.89,-0.55],
      [-2.892,0.91,-0.55],
      [-0.895,2.896,-0.55],
      [0.888,-2.89,2.448],
      [2.886,-0.904,2.439],
      [-0.895,2.896,2.51],
      [-2.892,0.91,2.519],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-0.896,2.894],[-2.893,0.908]],
    margin: 0.43,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180715-amsterdam",
  name: "Pand 12180715 (Amsterdam)",
  description: "Pand 12180715 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01987/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
