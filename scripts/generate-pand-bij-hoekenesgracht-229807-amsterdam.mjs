// Pand bij Hoekenesgracht (229807) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012229807",
  origin: [114809.85,485889.03],
  groundHeight: 42.391,
  groundSamplePoints: [[2.231,0.702],[2.008,1.415],[2.454,-0.012],[3.234,1.015]],
  groundNapM: -0.599,
  parts: [
  {
    vertices: [
      [1.389,-1.142,-0.55],
      [-0.497,-1.731,-0.55],
      [-1.389,1.124,-0.55],
      [0.498,1.712,-0.55],
      [1.389,-1.142,2.713],
      [0.498,1.712,2.721],
      [-1.389,1.124,2.713],
      [-0.497,-1.731,2.705],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,3],
      [5,3,6],
      [7,2,1],
      [2,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.389,-1.128],[0.497,1.726]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.03,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-hoekenesgracht-229807-amsterdam",
  name: "Pand bij Hoekenesgracht (229807)",
  description: "De gevel aan de waterzijde is circa 2,99 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241021_0921_Track92_Sphere_00056/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
