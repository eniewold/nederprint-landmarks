// Pand bij Lijnbaansgracht (169872) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169872",
  origin: [120524.8,486467.84],
  groundHeight: 43.348,
  groundSamplePoints: [[-0.731,2.764],[2.4,-1.317]],
  groundNapM: 0.358,
  parts: [
  {
    vertices: [
      [-1.97,-1.032,-0.55],
      [-1.918,0.023,-0.55],
      [0.814,2.287,-0.55],
      [2.356,0.395,-0.55],
      [-0.91,-2.31,-0.55],
      [0.769,2.249,-0.55],
      [2.017,0.811,-0.55],
      [-1.97,-1.032,4.561],
      [-0.91,-2.31,5.023],
      [0.205,0.633,4.359],
      [0.205,0.633,2.806],
      [0.769,2.249,2.806],
      [0.769,2.249,3.989],
      [2.017,0.811,4.515],
      [2.017,0.811,2.819],
      [2.356,0.395,4.664],
      [-1.918,0.023,4.284],
      [0.814,2.287,2.807],
    ],
    faces: [
      [4,0,1],
      [5,2,6],
      [6,3,4],
      [6,1,5],
      [1,6,4],
      [7,0,4],
      [4,8,7],
      [11,12,10],
      [9,10,12],
      [10,9,14],
      [13,14,9],
      [15,4,3],
      [4,15,8],
      [1,16,11],
      [11,5,1],
      [12,11,16],
      [14,13,15],
      [3,6,14],
      [14,15,3],
      [16,1,0],
      [0,7,16],
      [5,11,2],
      [17,2,11],
      [2,17,6],
      [14,6,17],
      [9,12,16],
      [15,13,9],
      [7,8,9],
      [9,16,7],
      [15,9,8],
      [11,10,14],
      [14,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.355,0.399],[0.814,2.29]],
    margin: 0.2,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.13,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-lijnbaansgracht-169872-amsterdam",
  name: "Pand bij Lijnbaansgracht (169872)",
  description: "De gevel aan de waterzijde is circa 2,44 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_0939_Track07_Sphere_00010/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
