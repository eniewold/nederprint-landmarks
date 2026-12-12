// Krom Boomssloot 65 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171319",
  origin: [121954.65,487117.86],
  groundHeight: 44.713,
  groundSamplePoints: [[-6.158,8.194],[-5.093,9.122],[-7.223,7.265],[-6.848,8.985]],
  groundNapM: 1.723,
  parts: [
  {
    vertices: [
      [-7.402,5.32,-0.55],
      [-3.142,9.034,-0.55],
      [6.853,-4.625,-0.55],
      [7.542,-5.53,-0.55],
      [2.947,-8.829,-0.55],
      [-4.984,7.427,-0.55],
      [5.35,-7.105,-0.55],
      [-3.142,9.034,11.749],
      [-4.984,7.427,14.417],
      [-4.984,7.427,15.347],
      [-4.769,6.43,14.885],
      [-7.402,5.32,11.84],
      [2.947,-8.829,11.707],
      [7.542,-5.53,12.0],
      [6.853,-4.625,12.006],
      [5.35,-7.105,14.952],
    ],
    faces: [
      [5,1,2],
      [2,3,6],
      [2,4,0],
      [0,5,2],
      [4,2,6],
      [5,8,7],
      [7,1,5],
      [9,10,8],
      [12,0,4],
      [0,12,11],
      [2,14,13],
      [13,3,2],
      [13,6,3],
      [6,13,15],
      [1,7,2],
      [14,2,7],
      [12,4,6],
      [6,15,12],
      [0,11,5],
      [8,5,11],
      [9,8,11],
      [7,8,10],
      [15,13,14],
      [7,10,14],
      [15,14,10],
      [11,12,10],
      [10,9,11],
      [15,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.141,9.033],[-7.401,5.319]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.34,0.72],[4.42,6.27,0.58],[7.17,9.02,0.58],[9.92,11.77,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.41,
    sill: true,
    ledge: 3.86,
    top: {"center":2.83,"width":4.57,"peak":14.89,"eave":12.26,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "krom-boomssloot-65-amsterdam",
  name: "Krom Boomssloot 65",
  description: "De gevel aan de waterzijde is circa 5,65 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/02/20/TMX7316010203-002974/pano_0005_000070/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
