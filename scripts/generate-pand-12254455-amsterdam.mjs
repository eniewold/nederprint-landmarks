// Pand 12254455 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254455",
  origin: [121893.38,486872.35],
  groundHeight: 43.985,
  groundSamplePoints: [[-1.525,-2.261],[-0.337,-3.062],[-2.712,-1.459],[-2.112,-3.131]],
  groundNapM: 0.995,
  parts: [
  {
    vertices: [
      [-3.144,0.448,-0.55],
      [-1.599,2.735,-0.55],
      [3.145,-0.48,-0.55],
      [1.606,-2.757,-0.55],
      [-1.599,2.735,3.188],
      [-3.144,0.448,3.139],
      [3.145,-0.48,3.19],
      [1.606,-2.757,3.141],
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
    line: [[-3.145,0.461],[1.606,-2.745]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.47,0.612]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254455-amsterdam",
  name: "Pand 12254455 (Amsterdam)",
  description: "Pand 12254455 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03726/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
