// IJburglaan 808 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012073416",
  origin: [128225.29,485355.56],
  groundHeight: 44.179,
  groundSamplePoints: [[-4.6,-5.244],[-5.636,-4.335],[-3.564,-6.154],[-5.293,-6.033]],
  groundNapM: 1.189,
  parts: [
  {
    vertices: [
      [-1.638,-6.053,-0.55],
      [-5.78,-2.415,-0.55],
      [1.647,6.046,-0.55],
      [5.789,2.408,-0.55],
      [2.035,-1.869,-0.55],
      [-2.4,1.437,-0.55],
      [5.789,2.408,13.463],
      [1.647,6.046,13.525],
      [2.035,-1.869,13.514],
      [2.035,-1.869,10.531],
      [-2.4,1.437,10.559],
      [-5.78,-2.415,10.532],
      [-2.4,1.437,13.58],
      [-1.638,-6.053,10.503],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,6],
      [6,3,2],
      [3,6,9],
      [9,4,3],
      [8,9,6],
      [11,5,1],
      [5,11,10],
      [10,2,5],
      [10,12,7],
      [2,10,7],
      [13,1,0],
      [1,13,11],
      [8,10,9],
      [10,8,12],
      [4,9,13],
      [13,0,4],
      [6,7,8],
      [12,8,7],
      [10,11,13],
      [13,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.781,-2.411],[-1.638,-6.049]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.28,0.72],[4.47,6.64,0.65],[7.65,9.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.47,
    sill: false,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-808-amsterdam",
  name: "IJburglaan 808",
  description: "De gevel aan de waterzijde is circa 5,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000489/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
