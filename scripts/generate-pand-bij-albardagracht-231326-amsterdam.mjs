// Pand bij Albardagracht (231326) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012231326",
  origin: [115811.7,488219.67],
  groundHeight: 42.094,
  groundSamplePoints: [[-0.082,3.999],[0.681,4.014],[-0.844,3.984],[-0.103,5.049]],
  groundNapM: -0.896,
  parts: [
  {
    vertices: [
      [1.577,-2.632,-0.55],
      [-1.477,-2.68,-0.55],
      [-1.583,2.618,-0.55],
      [1.468,2.678,-0.55],
      [-1.477,-2.68,2.692],
      [1.577,-2.632,2.699],
      [1.468,2.678,2.608],
      [-1.583,2.618,2.601],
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
    line: [[1.47,2.68],[-1.58,2.619]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.93,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-albardagracht-231326-amsterdam",
  name: "Pand bij Albardagracht (231326)",
  description: "De gevel aan de waterzijde is circa 3,05 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-02_11-19-33_00624/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
