// Peter Wotkehof 39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239027",
  origin: [128328.04,485698.65],
  groundHeight: 43.307,
  groundSamplePoints: [[-1.17,4.351],[4.469,-0.594]],
  groundNapM: 0.317,
  parts: [
  {
    vertices: [
      [-1.482,-5.344,-0.55],
      [-5.092,-2.182,-0.55],
      [1.492,5.338,-0.55],
      [5.098,2.169,-0.55],
      [-3.112,0.079,-0.55],
      [0.257,-3.36,-0.55],
      [-3.112,0.079,7.535],
      [-5.092,-2.182,7.574],
      [5.098,2.169,10.521],
      [1.492,5.338,10.532],
      [-1.482,-5.344,7.575],
      [-0.971,-2.107,13.364],
      [-0.971,-2.107,7.538],
      [0.257,-3.36,7.54],
      [0.257,-3.36,10.681],
      [-3.621,-1.627,13.314],
      [-3.621,-1.627,7.556],
      [-3.549,-1.825,7.557],
      [-3.549,-1.825,13.314],
      [-3.112,0.079,10.498],
      [-2.642,-0.401,7.535],
      [-2.642,-0.401,13.342],
    ],
    faces: [
      [4,2,3],
      [1,5,0],
      [5,1,4],
      [5,4,3],
      [6,4,1],
      [1,7,6],
      [2,9,3],
      [8,3,9],
      [7,1,0],
      [0,10,7],
      [11,12,13],
      [13,14,11],
      [3,8,13],
      [13,5,3],
      [14,13,8],
      [5,13,0],
      [10,0,13],
      [15,16,17],
      [17,18,15],
      [18,17,12],
      [12,11,18],
      [6,2,4],
      [6,19,9],
      [2,6,9],
      [19,6,20],
      [20,21,19],
      [15,20,16],
      [20,15,21],
      [13,12,10],
      [7,10,17],
      [20,6,16],
      [17,10,12],
      [7,16,6],
      [7,17,16],
      [9,19,21],
      [14,8,11],
      [15,18,21],
      [8,9,11],
      [11,21,18],
      [21,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.098,2.174],[1.491,5.342]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.41,2.37,0.72],[3.96,5.41,0.65],[6.42,7.87,0.65],[8.88,10.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.69,
    sill: false,
    ledge: 3.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-39-amsterdam",
  name: "Peter Wotkehof 39",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000556/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
