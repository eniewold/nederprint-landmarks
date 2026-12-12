// Stettineiland 32 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247667",
  origin: [120388.0,489649.08],
  groundHeight: 42.666,
  groundSamplePoints: [[2.885,2.41],[1.103,4.537]],
  groundNapM: -0.324,
  parts: [
  {
    vertices: [
      [5.411,-2.709,-0.55],
      [1.719,-5.795,-0.55],
      [-5.406,2.713,-0.55],
      [-1.714,5.799,-0.55],
      [0.253,3.451,-0.55],
      [-3.479,0.412,-0.55],
      [2.812,0.396,-0.55],
      [-0.886,-2.684,-0.55],
      [0.253,3.451,10.126],
      [0.253,3.451,8.363],
      [-3.479,0.412,8.383],
      [-3.479,0.412,10.082],
      [-1.714,5.799,8.054],
      [-0.886,-2.684,13.653],
      [-5.406,2.713,8.079],
      [1.719,-5.795,9.912],
      [5.411,-2.709,9.918],
      [2.812,0.396,13.651],
    ],
    faces: [
      [1,6,0],
      [6,1,7],
      [3,5,2],
      [5,3,4],
      [6,7,4],
      [5,4,7],
      [10,11,9],
      [8,9,11],
      [3,12,4],
      [9,4,12],
      [10,5,7],
      [10,13,11],
      [13,10,7],
      [14,2,5],
      [5,10,14],
      [15,7,1],
      [7,15,13],
      [2,14,12],
      [12,3,2],
      [15,1,0],
      [0,16,15],
      [6,17,16],
      [16,0,6],
      [9,8,17],
      [6,4,9],
      [9,17,6],
      [10,9,12],
      [12,14,10],
      [15,16,17],
      [17,13,15],
      [11,13,8],
      [17,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.72,-5.797],[5.412,-2.711]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.52,3.22,0.72],[4.15,6.29,0.65],[7.3,9.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.36,
    sill: false,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-32-amsterdam",
  name: "Stettineiland 32",
  description: "De gevel aan de waterzijde is circa 4,81 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/12/28/TMX7316010203-000529/pano_0000_000907/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
