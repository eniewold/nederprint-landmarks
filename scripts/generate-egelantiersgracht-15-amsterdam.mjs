// Egelantiersgracht 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174704",
  origin: [120707.36,487718.91],
  groundHeight: 43.23,
  groundSamplePoints: [[-2.932,6.035],[-3.952,5.655],[-1.912,6.416],[-3.299,7.019]],
  groundNapM: 0.24,
  parts: [
  {
    vertices: [
      [4.471,-4.49,-0.55],
      [-0.93,-6.15,-0.55],
      [-4.499,4.018,-0.55],
      [-0.42,5.539,-0.55],
      [-0.752,6.429,-0.55],
      [0.511,6.901,-0.55],
      [0.843,6.009,-0.55],
      [0.937,6.048,-0.55],
      [1.724,-5.334,-0.55],
      [-1.803,5.023,-0.55],
      [0.843,6.009,11.745],
      [0.511,6.901,11.781],
      [0.937,6.048,11.599],
      [-0.752,6.429,13.746],
      [-0.42,5.539,13.711],
      [-1.803,5.023,15.863],
      [4.471,-4.49,11.719],
      [-4.499,4.018,11.479],
      [-0.93,-6.15,11.676],
      [1.724,-5.334,15.909],
    ],
    faces: [
      [6,4,5],
      [6,7,0],
      [9,1,2],
      [4,6,3],
      [3,0,8],
      [1,9,8],
      [0,3,6],
      [3,8,9],
      [5,11,10],
      [10,6,5],
      [6,10,12],
      [12,7,6],
      [14,4,3],
      [4,14,13],
      [4,13,11],
      [11,5,4],
      [9,15,14],
      [14,3,9],
      [7,12,0],
      [16,0,12],
      [2,17,9],
      [15,9,17],
      [17,2,1],
      [1,18,17],
      [16,8,0],
      [8,16,19],
      [18,1,8],
      [8,19,18],
      [11,13,10],
      [16,12,10],
      [15,19,16],
      [14,10,13],
      [15,16,14],
      [10,14,16],
      [17,19,15],
      [19,17,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.805,5.988],[-4.463,4.024]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.38,0.72],[4.46,6.33,0.58],[7.23,9.1,0.58],[10.0,11.87,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.51,
    sill: true,
    ledge: 3.9,
    step: 0.83,
    top: {"center":2.81,"width":4.54,"peak":15.85,"eave":12.36,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-15-amsterdam",
  name: "Egelantiersgracht 15",
  description: "De gevel aan de waterzijde is circa 5,62 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01207/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
