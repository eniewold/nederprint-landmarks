// Marnixstraat 164 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168436",
  origin: [120170.61,487353.51],
  groundHeight: 43.936,
  groundSamplePoints: [[-7.287,1.35],[-7.55,-0.035],[-7.024,2.736],[-8.319,1.546]],
  groundNapM: 0.946,
  parts: [
  {
    vertices: [
      [-5.434,3.856,-0.55],
      [6.486,1.66,-0.55],
      [5.433,-3.881,-0.55],
      [-6.486,-1.684,-0.55],
      [6.399,1.204,-0.55],
      [5.553,-3.251,-0.55],
      [-5.935,1.213,-0.55],
      [5.443,-0.889,16.508],
      [5.443,-0.889,14.265],
      [5.788,0.904,14.287],
      [6.486,1.66,13.234],
      [-5.434,3.856,13.111],
      [5.553,-3.251,13.732],
      [6.399,1.204,13.798],
      [-5.935,1.213,16.383],
      [-6.486,-1.684,12.818],
      [5.433,-3.881,12.957],
      [5.088,-2.73,14.243],
    ],
    faces: [
      [3,5,2],
      [5,3,6],
      [4,0,1],
      [5,6,4],
      [0,4,6],
      [8,9,7],
      [0,11,1],
      [10,1,11],
      [4,13,12],
      [12,5,4],
      [15,6,3],
      [6,15,14],
      [15,3,2],
      [2,16,15],
      [7,17,8],
      [11,0,6],
      [6,14,11],
      [5,12,16],
      [16,2,5],
      [1,10,4],
      [13,4,10],
      [16,12,17],
      [17,7,14],
      [17,15,16],
      [15,17,14],
      [17,12,8],
      [13,9,8],
      [13,8,12],
      [14,7,11],
      [10,11,9],
      [9,13,10],
      [9,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.435,3.869],[-6.487,-1.672]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.75,0.72],[4.83,6.97,0.58],[7.87,10.01,0.58],[10.91,13.05,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.69,
    sill: true,
    ledge: 4.27,
    top: {"center":2.82,"width":4.56,"peak":16.25,"eave":13.54,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-164-amsterdam",
  name: "Marnixstraat 164",
  description: "De gevel aan de waterzijde is circa 5,64 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/22/TMX7316010203-002619/pano_0032_000003/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
