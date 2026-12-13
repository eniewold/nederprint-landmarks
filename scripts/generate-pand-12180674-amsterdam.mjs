// Pand 12180674 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180674",
  origin: [123240.7,486356.68],
  groundHeight: 44.505,
  groundSamplePoints: [[-1.491,2.265],[-2.544,1.574],[-0.439,2.957],[-2.068,3.143]],
  groundNapM: 1.515,
  parts: [
  {
    vertices: [
      [1.351,2.519,-0.55],
      [2.848,0.244,-0.55],
      [-1.362,-2.524,-0.55],
      [-2.858,-0.246,-0.55],
      [2.848,0.244,2.674],
      [1.351,2.519,2.674],
      [-1.362,-2.524,2.679],
      [-2.858,-0.246,2.679],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.355,2.52],[-2.855,-0.246]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.0,0.548]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180674-amsterdam",
  name: "Pand 12180674 (Amsterdam)",
  description: "Pand 12180674 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
