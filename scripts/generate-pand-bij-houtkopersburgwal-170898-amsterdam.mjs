// Pand bij Houtkopersburgwal (170898) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170898",
  origin: [122049.09,486958.71],
  groundHeight: 44.016,
  groundSamplePoints: [[-4.074,1.551],[2.991,-3.176]],
  groundNapM: 1.026,
  parts: [
  {
    vertices: [
      [3.495,0.006,-0.55],
      [1.326,-3.235,-0.55],
      [-3.494,-0.01,-0.55],
      [-1.692,2.685,-0.55],
      [-1.551,2.596,-0.55],
      [-1.161,3.123,-0.55],
      [-1.692,2.685,3.073],
      [-3.494,-0.01,3.072],
      [-1.161,3.123,3.074],
      [-1.551,2.596,3.073],
      [3.495,0.006,3.091],
      [1.326,-3.235,3.09],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [7,3,2],
      [3,7,6],
      [9,5,4],
      [5,9,8],
      [3,6,9],
      [9,4,3],
      [5,8,0],
      [10,0,8],
      [7,2,1],
      [1,11,7],
      [0,10,11],
      [11,1,0],
      [6,7,9],
      [10,8,9],
      [11,9,7],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.494,-0.01],[1.327,-3.236]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.4,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-houtkopersburgwal-170898-amsterdam",
  name: "Pand bij Houtkopersburgwal (170898)",
  description: "De gevel aan de waterzijde is circa 5,8 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000606/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
