// Marnixkade 80 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174191",
  origin: [120313.49,487825.17],
  groundHeight: 43.497,
  groundSamplePoints: [[-6.432,2.505],[-5.854,3.962],[-7.011,1.049],[-6.83,4.349]],
  groundNapM: 0.507,
  parts: [
  {
    vertices: [
      [-4.016,4.909,-0.55],
      [6.333,0.903,-0.55],
      [4.036,-4.929,-0.55],
      [-6.33,-0.916,-0.55],
      [5.546,1.207,-0.55],
      [2.313,-4.262,-0.55],
      [-4.317,4.151,-0.55],
      [4.036,-4.929,12.243],
      [6.333,0.903,12.114],
      [-4.317,4.151,15.502],
      [-6.33,-0.916,15.605],
      [-4.016,4.909,13.456],
      [2.313,-4.262,15.566],
      [5.546,1.207,13.421],
      [5.546,1.207,13.632],
      [5.493,1.123,13.667],
      [4.306,0.816,15.463],
    ],
    faces: [
      [4,1,2],
      [6,5,3],
      [6,0,4],
      [5,4,2],
      [5,6,4],
      [1,8,2],
      [7,2,8],
      [9,6,3],
      [3,10,9],
      [11,0,6],
      [6,9,11],
      [12,3,5],
      [3,12,10],
      [7,5,2],
      [5,7,12],
      [0,11,13],
      [13,4,0],
      [13,14,8],
      [1,4,8],
      [13,8,4],
      [14,13,15],
      [9,10,12],
      [12,16,9],
      [9,16,11],
      [13,11,16],
      [15,13,16],
      [7,8,15],
      [16,12,15],
      [14,15,8],
      [7,15,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.021,4.92],[-6.334,-0.906]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.97,0.72],[5.05,7.61,0.58],[8.51,11.08,0.58],[11.98,14.54,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.46,
    sill: true,
    ledge: 4.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-80-amsterdam",
  name: "Marnixkade 80",
  description: "De gevel aan de waterzijde is circa 6,27 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00026/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
