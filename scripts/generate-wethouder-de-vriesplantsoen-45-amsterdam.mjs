// Wethouder De Vriesplantsoen 45 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012097949",
  origin: [128097.24,478546.08],
  groundHeight: 42.1,
  groundSamplePoints: [[1.484,8.378],[1.997,8.379],[0.971,8.377],[1.482,9.428]],
  groundNapM: -0.89,
  parts: [
  {
    vertices: [
      [-0.236,4.121,-0.55],
      [0.475,4.83,-0.55],
      [0.462,7.015,-0.55],
      [2.513,7.018,-0.55],
      [2.527,-5.464,-0.55],
      [-2.865,-5.467,-0.55],
      [-2.853,4.116,-0.55],
      [2.515,4.571,-0.55],
      [0.224,4.58,-0.55],
      [2.523,-1.993,-0.55],
      [-2.86,-1.99,-0.55],
      [2.523,-1.993,8.963],
      [-2.86,-1.99,8.966],
      [2.513,7.018,2.434],
      [0.462,7.015,2.428],
      [-2.865,-5.467,5.516],
      [-0.236,4.121,2.881],
      [-2.853,4.116,2.888],
      [0.224,4.58,2.423],
      [2.527,-5.464,5.518],
      [2.515,4.571,2.43],
      [0.475,4.83,2.424],
    ],
    faces: [
      [10,4,5],
      [10,6,0],
      [7,8,1],
      [1,2,3],
      [4,10,9],
      [9,10,0],
      [1,3,7],
      [9,0,7],
      [8,7,0],
      [2,14,3],
      [13,3,14],
      [15,10,5],
      [10,15,12],
      [6,17,16],
      [16,0,6],
      [0,16,18],
      [18,8,0],
      [17,6,10],
      [10,12,17],
      [15,5,4],
      [4,19,15],
      [3,13,20],
      [20,7,3],
      [7,20,9],
      [11,9,20],
      [4,9,19],
      [11,19,9],
      [8,18,1],
      [21,1,18],
      [21,2,1],
      [2,21,14],
      [12,15,19],
      [19,11,12],
      [13,14,21],
      [21,18,20],
      [20,13,21],
      [12,11,16],
      [16,17,12],
      [20,18,16],
      [20,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.512,7.03],[0.461,7.026]],
    margin: 0.16,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.75,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-de-vriesplantsoen-45-amsterdam",
  name: "Wethouder De Vriesplantsoen 45",
  description: "De gevel aan de waterzijde is circa 2,05 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/06/03/TMX7316010203-001210/pano_0001_003623/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
