// Pand bij Uilenburgergracht (246212) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246212",
  origin: [122273.39,487010.36],
  groundHeight: 44.915,
  groundSamplePoints: [[-1.343,2.032],[-1.959,1.626],[-0.726,2.437],[-1.92,2.909]],
  groundNapM: 1.925,
  parts: [
  {
    vertices: [
      [-1.832,0.08,-0.55],
      [0.632,1.702,-0.55],
      [1.825,-0.112,-0.55],
      [-0.639,-1.734,-0.55],
      [1.825,-0.112,2.847],
      [0.632,1.702,2.825],
      [-0.639,-1.734,2.836],
      [-1.832,0.08,2.815],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.632,1.715],[-1.833,0.093]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.14,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-uilenburgergracht-246212-amsterdam",
  name: "Pand bij Uilenburgergracht (246212)",
  description: "De gevel aan de waterzijde is circa 2,95 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/06/TMX7316010203-000354/pano_0001_001215/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
