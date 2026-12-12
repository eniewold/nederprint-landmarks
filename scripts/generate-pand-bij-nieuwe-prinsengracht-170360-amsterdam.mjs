// Pand bij Nieuwe Prinsengracht (170360) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170360",
  origin: [122349.32,486341.36],
  groundHeight: 43.908,
  groundSamplePoints: [[0.678,-2.352],[2.507,-1.821],[-1.151,-2.883],[0.971,-3.36]],
  groundNapM: 0.918,
  parts: [
  {
    vertices: [
      [-3.359,-2.114,-0.55],
      [-3.973,-0.0,-0.55],
      [3.342,2.125,-0.55],
      [3.956,0.008,-0.55],
      [-3.359,-2.114,2.455],
      [3.956,0.008,2.411],
      [3.342,2.125,2.678],
      [-3.973,-0.0,2.721],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,0,3],
      [0,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,6],
      [6,2,1],
      [4,1,0],
      [1,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.356,-2.117],[3.96,0.006]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,1.8,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-prinsengracht-170360-amsterdam",
  name: "Pand bij Nieuwe Prinsengracht (170360)",
  description: "De gevel aan de waterzijde is circa 7,62 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track31_Sphere_00001/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
