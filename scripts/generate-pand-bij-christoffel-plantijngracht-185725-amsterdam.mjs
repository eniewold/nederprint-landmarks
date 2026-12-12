// Pand bij Christoffel Plantijngracht (185725) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185725",
  origin: [116076.33,485805.76],
  groundHeight: 42.069,
  groundSamplePoints: [[2.265,-7.076],[0.308,-7.703],[4.222,-6.449],[2.585,-8.076]],
  groundNapM: -0.921,
  courts: 0,
  parts: [
  {
    vertices: [
      [5.769,-4.541,-0.55],
      [-2.059,-7.049,-0.55],
      [-5.768,4.529,-0.55],
      [2.06,7.035,-0.55],
      [-2.059,-7.049,2.405],
      [5.769,-4.541,2.714],
      [2.06,7.035,2.654],
      [-5.768,4.529,2.345],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.061,-7.044],[5.767,-4.537]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,1.78,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-christoffel-plantijngracht-185725-amsterdam",
  name: "Pand bij Christoffel Plantijngracht (185725)",
  description: "De gevel aan de waterzijde is circa 8,22 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
