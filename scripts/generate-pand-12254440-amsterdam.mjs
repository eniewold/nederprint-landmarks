// Pand 12254440 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254440",
  origin: [121921.97,486852.94],
  groundHeight: 43.972,
  groundSamplePoints: [[-1.538,-2.261],[-2.735,-1.449],[-0.341,-3.073],[-2.128,-3.13]],
  groundNapM: 0.982,
  parts: [
  {
    vertices: [
      [-3.174,0.468,-0.55],
      [-1.621,2.757,-0.55],
      [3.168,-0.49,-0.55],
      [1.615,-2.781,-0.55],
      [-1.621,2.757,3.213],
      [-3.174,0.468,3.124],
      [3.168,-0.49,3.182],
      [1.615,-2.781,3.093],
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
    line: [[-3.175,0.48],[1.614,-2.768]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.44,0.617]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254440-amsterdam",
  name: "Pand 12254440 (Amsterdam)",
  description: "Pand 12254440 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03719/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
