// Pand bij Stadiongracht (251843) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012251843",
  origin: [118734.8,483883.31],
  groundHeight: 44.185,
  groundSamplePoints: [[0.316,4.331],[1.068,4.284],[-0.437,4.378],[0.381,5.379]],
  groundNapM: 1.195,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.269,3.065,-0.55],
      [1.741,2.879,-0.55],
      [1.224,-3.143,-0.55],
      [-1.673,-2.92,-0.55],
      [1.741,2.879,2.519],
      [-1.269,3.065,2.535],
      [1.224,-3.143,2.559],
      [-1.673,-2.92,2.575],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[1.737,2.89],[-1.273,3.077]],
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
  slug: "pand-bij-stadiongracht-251843-amsterdam",
  name: "Pand bij Stadiongracht (251843)",
  description: "De gevel aan de waterzijde is circa 3,02 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
