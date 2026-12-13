// Pand 12173722 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173722",
  origin: [120684.43,488089.67],
  groundHeight: 43.641,
  groundSamplePoints: [[-2.487,-0.61],[-2.64,0.022],[-2.333,-1.241],[-3.507,-0.858]],
  groundNapM: 0.651,
  parts: [
  {
    vertices: [
      [-1.481,0.985,-0.55],
      [0.871,1.557,-0.55],
      [1.484,-0.97,-0.55],
      [-0.868,-1.541,-0.55],
      [0.871,1.557,6.078],
      [-1.481,0.985,5.999],
      [1.484,-0.97,6.06],
      [-0.868,-1.541,5.981],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-1.482,0.972],[-0.868,-1.554]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.07,0.72],[4.15,5.32,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173722-amsterdam",
  name: "Pand 12173722 (Amsterdam)",
  description: "Pand 12173722 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
