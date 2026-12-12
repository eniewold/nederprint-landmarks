// Stettineiland 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247653",
  origin: [120366.07,489631.01],
  groundHeight: 42.642,
  groundSamplePoints: [[2.524,2.117],[0.676,4.323]],
  groundNapM: -0.348,
  parts: [
  {
    vertices: [
      [-5.187,3.152,-0.55],
      [-2.208,5.665,-0.55],
      [5.185,-3.16,-0.55],
      [2.193,-5.66,-0.55],
      [-3.449,1.076,-0.55],
      [-0.524,3.655,-0.55],
      [2.555,-0.021,-0.55],
      [-0.433,-2.525,-0.55],
      [-5.187,3.152,8.198],
      [-3.449,1.076,7.646],
      [-0.524,3.655,10.593],
      [-0.524,3.655,8.448],
      [-3.449,1.076,10.693],
      [-0.433,-2.525,14.829],
      [-0.433,-2.525,14.925],
      [2.193,-5.66,11.123],
      [-2.208,5.665,8.983],
      [5.185,-3.16,11.145],
      [2.555,-0.021,14.814],
      [2.555,-0.021,14.952],
    ],
    faces: [
      [5,0,1],
      [4,5,6],
      [6,2,3],
      [6,7,4],
      [0,5,4],
      [7,6,3],
      [9,0,4],
      [0,9,8],
      [9,12,11],
      [10,11,12],
      [9,4,7],
      [9,13,12],
      [13,9,7],
      [15,7,3],
      [13,15,14],
      [7,15,13],
      [0,8,1],
      [16,1,8],
      [15,3,2],
      [2,17,15],
      [11,10,18],
      [6,5,11],
      [11,18,6],
      [1,16,11],
      [11,5,1],
      [13,14,18],
      [19,18,14],
      [18,19,17],
      [2,6,17],
      [18,17,6],
      [8,9,11],
      [11,16,8],
      [10,12,18],
      [13,18,12],
      [14,15,19],
      [17,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.194,-5.663],[5.185,-3.163]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.71,0.72],[3.9,5.57,0.65],[6.58,8.26,0.65],[9.27,10.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.58,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-20-amsterdam",
  name: "Stettineiland 20",
  description: "De gevel aan de waterzijde is circa 3,9 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_54_42_00110/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
