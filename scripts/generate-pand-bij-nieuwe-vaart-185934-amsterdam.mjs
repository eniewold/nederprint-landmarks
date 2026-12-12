// Pand bij Nieuwe Vaart (185934) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185934",
  origin: [124352.27,486738.75],
  groundHeight: 44.019,
  groundSamplePoints: [[0.007,-4.979],[1.209,-4.976],[-1.194,-4.981],[0.005,-3.929]],
  groundNapM: 1.029,
  parts: [
  {
    vertices: [
      [2.406,-2.564,-0.55],
      [-2.402,-2.575,-0.55],
      [-2.411,2.581,-0.55],
      [2.395,2.591,-0.55],
      [2.406,-2.564,2.707],
      [2.395,2.591,2.765],
      [-2.411,2.581,2.793],
      [-2.402,-2.575,2.736],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,5],
      [5,3,2],
      [7,2,1],
      [2,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.401,-2.584],[2.406,-2.574]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.04,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-185934-amsterdam",
  name: "Pand bij Nieuwe Vaart (185934)",
  description: "De gevel aan de waterzijde is circa 4,81 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_12-22-09_01597/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
