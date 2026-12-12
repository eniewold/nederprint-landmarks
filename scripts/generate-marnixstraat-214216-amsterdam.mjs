// Marnixstraat 214–216 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170797",
  origin: [120184.49,487173.69],
  groundHeight: 44.388,
  groundSamplePoints: [[6.306,2.701],[6.863,1.393],[5.749,4.01],[7.272,3.113]],
  groundNapM: 1.398,
  parts: [
  {
    vertices: [
      [-6.179,0.427,-0.55],
      [3.95,4.775,-0.55],
      [6.18,-0.458,-0.55],
      [-3.951,-4.807,-0.55],
      [-5.184,0.854,-0.55],
      [2.904,4.326,-0.55],
      [4.404,3.711,-0.55],
      [-2.985,-4.394,-0.55],
      [6.18,-0.458,16.278],
      [4.404,3.711,12.869],
      [4.404,3.711,16.218],
      [3.297,3.274,15.883],
      [3.297,3.274,16.221],
      [-5.184,0.854,15.696],
      [-6.179,0.427,12.657],
      [-5.184,0.854,16.233],
      [-2.985,-4.394,15.596],
      [-2.985,-4.394,16.309],
      [2.904,4.326,16.206],
      [2.904,4.326,15.476],
      [3.95,4.775,12.582],
      [-3.951,-4.807,12.651],
    ],
    faces: [
      [2,5,6],
      [5,1,6],
      [5,2,7],
      [7,3,0],
      [5,7,4],
      [4,7,0],
      [9,10,8],
      [2,6,9],
      [9,8,2],
      [11,12,10],
      [10,9,11],
      [0,14,4],
      [13,4,14],
      [17,13,16],
      [13,17,15],
      [13,15,18],
      [5,4,19],
      [13,18,19],
      [13,19,4],
      [5,19,20],
      [20,1,5],
      [21,0,3],
      [0,21,14],
      [21,3,7],
      [7,16,21],
      [16,7,2],
      [16,8,17],
      [8,16,2],
      [19,18,11],
      [12,11,18],
      [1,20,6],
      [9,6,20],
      [14,16,13],
      [16,14,21],
      [8,10,12],
      [15,17,12],
      [12,18,15],
      [8,12,17],
      [19,11,9],
      [9,20,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.179,-0.445],[3.949,4.789]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.67,0.72],[3.86,5.51,0.65],[6.52,8.18,0.65],[9.19,10.84,0.65],[11.85,13.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.15,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-214216-amsterdam",
  name: "Marnixstraat 214–216",
  description: "De gevel aan de waterzijde is circa 5,69 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00126/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
