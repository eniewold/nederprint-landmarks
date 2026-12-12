// IJburglaan 662 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132275",
  origin: [128026.02,485531.43],
  groundHeight: 46.294,
  groundSamplePoints: [[-4.17,-4.792],[-3.128,-5.707],[-5.211,-3.876],[-4.863,-5.58]],
  groundNapM: 3.304,
  parts: [
  {
    vertices: [
      [-1.194,-5.611,-0.55],
      [-5.361,-1.95,-0.55],
      [1.2,5.602,-0.55],
      [5.367,1.942,-0.55],
      [1.385,-2.642,-0.55],
      [-3.246,0.485,-0.55],
      [-1.852,-0.439,12.407],
      [-1.852,-0.439,9.598],
      [-1.67,-0.561,9.597],
      [-1.67,-0.561,12.408],
      [1.2,5.602,12.513],
      [-3.246,0.485,9.605],
      [-3.246,0.485,12.396],
      [-5.361,-1.95,9.626],
      [5.367,1.942,12.535],
      [-1.194,-5.611,9.607],
      [1.135,-2.421,9.583],
      [1.135,-2.421,12.429],
      [1.385,-2.642,9.582],
      [1.385,-2.642,12.43],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,7,8],
      [8,9,6],
      [11,2,5],
      [11,12,10],
      [2,11,10],
      [12,11,7],
      [7,6,12],
      [11,5,1],
      [1,13,11],
      [2,10,3],
      [14,3,10],
      [15,1,0],
      [1,15,13],
      [9,8,16],
      [16,17,9],
      [19,16,18],
      [16,19,17],
      [3,14,18],
      [18,4,3],
      [19,18,14],
      [4,18,0],
      [15,0,18],
      [6,9,10],
      [10,12,6],
      [19,14,17],
      [10,9,14],
      [17,14,9],
      [11,13,7],
      [8,7,13],
      [18,16,15],
      [15,8,13],
      [8,15,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.362,-1.947],[-1.195,-5.608]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.98,0.72],[4.17,6.04,0.65],[7.05,8.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.57,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-662-amsterdam",
  name: "IJburglaan 662",
  description: "De gevel aan de waterzijde is circa 5,55 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/07/13/TMX7316010203-000363/pano_0000_001810/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
