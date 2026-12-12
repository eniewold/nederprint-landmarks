// Marnixkade 88 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174113",
  origin: [120295.14,487778.6],
  groundHeight: 43.807,
  groundSamplePoints: [[-6.437,2.498],[-5.865,3.952],[-7.01,1.044],[-7.414,2.883]],
  groundNapM: 0.817,
  parts: [
  {
    vertices: [
      [-4.032,4.901,-0.55],
      [6.334,0.888,-0.55],
      [4.045,-4.928,-0.55],
      [-6.321,-0.915,-0.55],
      [0.878,3.0,-0.55],
      [4.97,1.416,-0.55],
      [2.697,-4.406,-0.55],
      [-1.235,-2.884,-0.55],
      [0.878,3.0,15.969],
      [-4.032,4.901,14.814],
      [-6.321,-0.915,14.714],
      [-1.235,-2.884,15.911],
      [4.045,-4.928,12.756],
      [6.334,0.888,12.75],
      [2.697,-4.406,15.009],
      [4.97,1.416,15.03],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [4,7,3],
      [7,4,5],
      [5,2,6],
      [7,5,6],
      [0,9,4],
      [8,4,9],
      [10,3,7],
      [7,11,10],
      [1,13,2],
      [12,2,13],
      [10,0,3],
      [0,10,9],
      [12,6,2],
      [6,12,14],
      [14,7,6],
      [7,14,11],
      [5,15,13],
      [13,1,5],
      [4,8,15],
      [15,5,4],
      [11,8,10],
      [9,10,8],
      [14,12,13],
      [13,15,14],
      [11,14,15],
      [15,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.036,4.911],[-6.326,-0.904]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.09,0.72],[5.17,7.57,0.58],[8.47,10.87,0.58],[11.77,14.17,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.81,
    sill: true,
    ledge: 4.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-88-amsterdam",
  name: "Marnixkade 88",
  description: "De gevel aan de waterzijde is circa 6,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00036/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
