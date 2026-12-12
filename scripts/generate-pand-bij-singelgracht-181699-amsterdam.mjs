// Pand bij Singelgracht (181699) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181699",
  origin: [122393.16,486004.13],
  groundHeight: 45.413,
  groundSamplePoints: [[2.183,-6.037],[3.32,-5.626],[1.046,-6.449],[2.541,-7.025]],
  groundNapM: 2.423,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.002,3.951,-0.55],
      [0.556,5.6,-0.55],
      [3.994,-3.942,-0.55],
      [-0.554,-5.588,-0.55],
      [0.556,5.6,3.022],
      [-4.002,3.951,3.078],
      [3.994,-3.942,3.009],
      [-0.554,-5.588,3.065],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.55,-5.591],[3.998,-3.945]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.34,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-singelgracht-181699-amsterdam",
  name: "Pand bij Singelgracht (181699)",
  description: "De gevel aan de waterzijde is circa 4,84 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03239/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
