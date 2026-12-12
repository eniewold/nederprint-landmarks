// Pand bij Boerenwetering (204991) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012204991",
  origin: [120813.11,484200.98],
  groundHeight: 43.631,
  groundSamplePoints: [[3.236,-0.29],[3.182,-0.912],[3.291,0.333]],
  groundNapM: 0.641,
  parts: [
  {
    vertices: [
      [-1.787,1.42,-0.55],
      [1.996,1.078,-0.55],
      [1.78,-1.413,-0.55],
      [-2.006,-1.069,-0.55],
      [1.78,-1.413,5.122],
      [1.996,1.078,5.33],
      [-2.006,-1.069,5.038],
      [-1.787,1.42,5.245],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,4],
      [4,2,1],
      [6,3,2],
      [2,4,6],
      [6,0,3],
      [0,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.783,-1.418],[2.0,1.073]],
    margin: 0.2,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.29,0.72],[3.39,4.49,0.65]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-boerenwetering-204991-amsterdam",
  name: "Pand bij Boerenwetering (204991)",
  description: "De gevel aan de waterzijde is circa 2,5 m breed. Het model heeft 1 vensteras en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_12-49-24_01106/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
