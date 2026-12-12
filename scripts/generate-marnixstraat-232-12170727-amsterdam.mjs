// Marnixstraat 232 · pand 170727 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170727",
  origin: [120200.94,487132.35],
  groundHeight: 44.349,
  groundSamplePoints: [[7.435,3.104],[7.937,1.945],[6.934,4.263],[8.399,3.521]],
  groundNapM: 1.359,
  parts: [
  {
    vertices: [
      [-8.303,-0.967,-0.55],
      [5.194,4.873,-0.55],
      [7.202,0.237,-0.55],
      [-3.452,-4.374,-0.55],
      [-8.562,-1.161,-0.55],
      [-8.224,-1.016,-0.55],
      [7.086,0.506,-0.55],
      [6.438,-0.092,-0.55],
      [7.202,0.237,11.624],
      [7.086,0.506,11.619],
      [6.438,-0.092,12.163],
      [-8.562,-1.161,13.296],
      [-3.452,-4.374,13.307],
      [-8.224,-1.016,13.303],
      [-8.303,-0.967,13.303],
      [6.32,0.166,13.516],
      [6.32,0.166,12.162],
      [7.086,0.506,13.533],
      [6.438,-0.092,13.513],
      [5.194,4.873,13.585],
    ],
    faces: [
      [6,2,7],
      [5,3,4],
      [5,0,1],
      [1,6,7],
      [1,3,5],
      [3,1,7],
      [6,9,2],
      [8,2,9],
      [8,7,2],
      [7,8,10],
      [11,4,3],
      [3,12,11],
      [4,11,5],
      [13,5,11],
      [14,0,5],
      [5,13,14],
      [17,16,9],
      [16,17,15],
      [16,15,18],
      [18,10,16],
      [1,19,9],
      [9,6,1],
      [17,9,19],
      [0,14,1],
      [19,1,14],
      [10,3,7],
      [10,18,12],
      [3,10,12],
      [8,9,10],
      [16,10,9],
      [13,11,12],
      [19,14,13],
      [15,17,19],
      [12,18,15],
      [19,13,12],
      [12,15,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.2,0.25],[5.193,4.885]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.19,0.72],[4.38,6.53,0.65],[7.54,9.69,0.65],[10.7,12.86,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.5,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-232-12170727-amsterdam",
  name: "Marnixstraat 232 · pand 170727",
  description: "De gevel aan de waterzijde is circa 5,05 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track02_Sphere_00135/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
