// Pand bij Stadiongracht (218285) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012218285",
  origin: [118731.83,483883.5],
  groundHeight: 44.193,
  groundSamplePoints: [[0.293,4.336],[1.041,4.285],[-0.455,4.387],[0.364,5.383]],
  groundNapM: 1.203,
  parts: [
  {
    vertices: [
      [1.297,-3.11,-0.55],
      [-1.696,-2.906,-0.55],
      [-1.291,3.08,-0.55],
      [1.701,2.875,-0.55],
      [-1.696,-2.906,2.566],
      [1.297,-3.11,2.558],
      [1.701,2.875,2.524],
      [-1.291,3.08,2.533],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[1.697,2.887],[-1.295,3.091]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.85,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-stadiongracht-218285-amsterdam",
  name: "Pand bij Stadiongracht (218285)",
  description: "De gevel aan de waterzijde is circa 3,0 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001966/pano_0000_000244/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
