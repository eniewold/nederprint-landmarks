// Peter Wotkehof 33 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239022",
  origin: [128317.15,485708.2],
  groundHeight: 43.888,
  groundSamplePoints: [[-1.235,4.42],[-2.023,5.113]],
  groundNapM: 0.898,
  parts: [
  {
    vertices: [
      [-5.174,-2.115,-0.55],
      [1.093,5.036,-0.55],
      [1.431,5.405,-0.55],
      [5.181,2.111,-0.55],
      [-1.413,-5.412,-0.55],
      [0.406,-3.336,-0.55],
      [-3.514,-0.222,-0.55],
      [-1.413,-5.412,7.508],
      [0.406,-3.336,6.786],
      [-3.514,-0.222,9.631],
      [-3.514,-0.222,6.704],
      [0.406,-3.336,9.544],
      [1.431,5.405,9.765],
      [1.093,5.036,9.757],
      [5.181,2.111,9.674],
      [-5.174,-2.115,7.363],
    ],
    faces: [
      [6,4,0],
      [3,1,2],
      [1,3,5],
      [4,6,5],
      [1,5,6],
      [5,8,4],
      [7,4,8],
      [11,10,8],
      [10,11,9],
      [13,2,1],
      [2,13,12],
      [2,12,14],
      [14,3,2],
      [10,1,6],
      [10,9,13],
      [1,10,13],
      [15,0,4],
      [4,7,15],
      [3,14,8],
      [8,5,3],
      [11,8,14],
      [10,6,0],
      [0,15,10],
      [13,9,11],
      [14,12,13],
      [13,11,14],
      [7,8,10],
      [10,15,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.18,2.116],[1.431,5.409]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.51,0.72],[3.7,4.89,0.65],[5.9,7.09,0.65],[8.1,9.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.65,
    sill: false,
    ledge: 2.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-33-amsterdam",
  name: "Peter Wotkehof 33",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000554/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
