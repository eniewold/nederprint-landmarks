// Baarsjesweg 216 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183188",
  origin: [118939.42,486359.65],
  groundHeight: 45.086,
  groundSamplePoints: [[2.492,4.62],[1.704,5.046],[3.279,4.195],[2.99,5.544]],
  groundNapM: 2.096,
  parts: [
  {
    vertices: [
      [-0.281,-4.289,-0.55],
      [-3.431,-2.588,-0.55],
      [0.275,4.274,-0.55],
      [3.426,2.573,-0.55],
      [-3.431,-2.588,2.845],
      [-0.281,-4.289,2.848],
      [3.426,2.573,2.832],
      [0.275,4.274,2.829],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.425,2.582],[0.275,4.283]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.15,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "baarsjesweg-216-amsterdam",
  name: "Baarsjesweg 216",
  description: "De gevel aan de waterzijde is circa 3,58 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241206_0806_Track30_Sphere_00095/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
