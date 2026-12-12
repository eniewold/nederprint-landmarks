// Pand bij Polygoongracht (244816) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244816",
  origin: [128674.18,485490.96],
  groundHeight: 44.393,
  groundSamplePoints: [[-2.603,-2.963],[-2.282,-3.246],[-2.924,-2.679],[-3.298,-3.75]],
  groundNapM: 1.403,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.13,1.491,-0.55],
      [2.305,1.322,-0.55],
      [-1.068,-2.522,-0.55],
      [-2.351,-1.387,-0.55],
      [1.075,2.516,-0.55],
      [2.179,1.543,-0.55],
      [1.075,2.516,3.101],
      [-2.351,-1.387,3.094],
      [2.305,1.322,3.059],
      [2.13,1.491,3.065],
      [-1.068,-2.522,3.053],
      [2.179,1.543,3.065],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [7,4,3],
      [4,7,6],
      [0,9,8],
      [8,1,0],
      [1,8,10],
      [10,2,1],
      [10,3,2],
      [3,10,7],
      [11,9,5],
      [0,5,9],
      [4,6,11],
      [11,5,4],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.818,2.223],[-2.094,-1.094]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.41,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-polygoongracht-244816-amsterdam",
  name: "Pand bij Polygoongracht (244816)",
  description: "De gevel aan de waterzijde is circa 4,41 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00684/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
