// J.M. van der Meylaan 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122797",
  origin: [124760.07,486761.61],
  groundHeight: 44.91,
  groundSamplePoints: [[-1.326,-7.683],[0.047,-6.624],[1.427,-6.615],[-1.333,-6.633]],
  groundNapM: 1.92,
  parts: [
  {
    vertices: [
      [2.8,-5.252,-0.55],
      [-2.721,-5.287,-0.55],
      [-2.801,5.266,-0.55],
      [2.719,5.302,-0.55],
      [2.786,-3.483,-0.55],
      [-2.727,-4.393,-0.55],
      [-2.727,-4.393,5.66],
      [-2.727,-4.393,3.067],
      [2.786,-3.483,3.076],
      [2.786,-3.483,5.632],
      [2.8,-5.252,3.006],
      [-2.801,5.266,5.665],
      [2.719,5.302,5.637],
      [-2.721,-5.287,3.032],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [9,7,8],
      [7,9,6],
      [4,8,10],
      [10,0,4],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,12],
      [12,3,2],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [13,5,1],
      [5,13,7],
      [10,1,0],
      [1,10,13],
      [11,6,9],
      [9,12,11],
      [8,7,10],
      [13,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.722,-5.292],[2.798,-5.256]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.35,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "j-m-van-der-meylaan-14-amsterdam",
  name: "J.M. van der Meylaan 14",
  description: "De gevel aan de waterzijde is circa 5,52 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/05/10/TMX7316010203-002136/pano_0000_000072/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
