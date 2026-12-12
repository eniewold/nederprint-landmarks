// Geldersekade 108 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182400",
  origin: [121859.19,487414.22],
  groundHeight: 44.518,
  groundSamplePoints: [[5.913,-2.499],[5.66,-3.498],[6.165,-1.501],[6.931,-2.757]],
  groundNapM: 1.528,
  parts: [
  {
    vertices: [
      [5.108,-0.167,-0.55],
      [4.098,-4.078,-0.55],
      [4.098,-4.163,-0.55],
      [-5.265,0.278,-0.55],
      [-3.919,4.096,-0.55],
      [4.098,-4.078,14.441],
      [5.108,-0.167,14.354],
      [-5.265,0.278,14.434],
      [4.098,-4.163,14.443],
      [-3.919,4.096,14.346],
    ],
    faces: [
      [1,2,3],
      [3,4,0],
      [0,1,3],
      [0,6,1],
      [5,1,6],
      [7,3,2],
      [2,8,7],
      [1,5,2],
      [8,2,5],
      [9,4,3],
      [3,7,9],
      [4,9,0],
      [6,0,9],
      [7,8,5],
      [6,9,7],
      [7,5,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.099,-4.166],[5.109,-0.171]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.95,0.72],[5.03,7.32,0.58],[8.22,10.51,0.58],[11.41,13.7,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.34,
    sill: true,
    ledge: 4.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-108-amsterdam",
  name: "Geldersekade 108",
  description: "De gevel aan de waterzijde is circa 4,12 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00511/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
