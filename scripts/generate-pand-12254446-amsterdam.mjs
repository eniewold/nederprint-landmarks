// Pand 12254446 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254446",
  origin: [121903.72,486846.76],
  groundHeight: 43.975,
  groundSamplePoints: [[1.534,2.257],[2.751,1.431],[0.316,3.083],[2.123,3.126]],
  groundNapM: 0.985,
  parts: [
  {
    vertices: [
      [-1.658,2.779,-0.55],
      [3.212,-0.524,-0.55],
      [1.669,-2.797,-0.55],
      [-3.201,0.506,-0.55],
      [1.669,-2.797,3.155],
      [3.212,-0.524,3.141],
      [-3.201,0.506,3.155],
      [-1.658,2.779,3.14],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.211,-0.512],[-1.659,2.792]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.46,0.624]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254446-amsterdam",
  name: "Pand 12254446 (Amsterdam)",
  description: "Pand 12254446 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03721/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
