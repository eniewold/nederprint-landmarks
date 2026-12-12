// Hobbemakade 28 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012151199",
  origin: [120856.77,485578.02],
  groundHeight: 43.619,
  groundSamplePoints: [[7.517,-0.492],[7.392,-2.598],[7.641,1.614],[8.565,-0.554]],
  groundNapM: 0.629,
  parts: [
  {
    vertices: [
      [5.92,-4.642,-0.55],
      [-6.344,-3.932,-0.55],
      [-5.919,4.683,-0.55],
      [6.417,3.785,-0.55],
      [4.31,-4.547,-0.55],
      [-5.541,-3.979,-0.55],
      [-4.566,4.585,-0.55],
      [4.734,3.906,-0.55],
      [6.417,3.785,11.133],
      [4.734,3.906,13.814],
      [-4.566,4.585,10.781],
      [-4.566,4.585,13.671],
      [5.92,-4.642,11.203],
      [-5.919,4.683,10.689],
      [-6.344,-3.932,10.606],
      [4.31,-4.547,13.763],
      [-5.541,-3.979,10.661],
      [-4.533,-0.338,10.753],
      [-4.533,-0.338,13.646],
      [-5.541,-3.979,13.611],
    ],
    faces: [
      [5,1,2],
      [3,4,7],
      [4,3,0],
      [6,5,2],
      [7,4,6],
      [5,6,4],
      [7,9,8],
      [8,3,7],
      [10,11,9],
      [7,6,10],
      [10,9,7],
      [3,8,0],
      [12,0,8],
      [14,2,1],
      [2,14,13],
      [12,4,0],
      [4,12,15],
      [14,1,5],
      [5,16,14],
      [18,10,17],
      [10,18,11],
      [2,13,6],
      [10,6,13],
      [19,17,16],
      [17,19,18],
      [16,5,4],
      [16,15,19],
      [15,16,4],
      [12,8,15],
      [9,15,8],
      [13,14,17],
      [17,10,13],
      [16,17,14],
      [9,11,18],
      [19,15,18],
      [9,18,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.92,-4.625],[6.418,3.8]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,4.05,0.72],[4.68,7.35,0.65],[8.36,11.03,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.95,
    sill: false,
    ledge: 4.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-28-amsterdam",
  name: "Hobbemakade 28",
  description: "De gevel aan de waterzijde is circa 8,44 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_08-09-56_01782/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
