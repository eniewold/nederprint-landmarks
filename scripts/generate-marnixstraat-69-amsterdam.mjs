// Marnixstraat 69 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172599",
  origin: [120590.44,488389.47],
  groundHeight: 42.981,
  groundSamplePoints: [[7.316,-2.872],[6.768,-4.263],[7.865,-1.481],[8.293,-3.257]],
  groundNapM: -0.009,
  parts: [
  {
    vertices: [
      [-4.965,5.172,-0.55],
      [7.158,0.416,-0.55],
      [4.963,-5.146,-0.55],
      [-7.149,-0.395,-0.55],
      [-5.99,2.561,-0.55],
      [6.141,-2.161,-0.55],
      [-4.965,5.172,14.855],
      [-5.99,2.561,17.625],
      [4.963,-5.146,14.528],
      [6.141,-2.161,17.682],
      [7.158,0.416,14.945],
      [-7.149,-0.395,14.504],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [5,9,8],
      [8,2,5],
      [0,6,1],
      [10,1,6],
      [1,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,7],
      [11,3,2],
      [2,8,11],
      [6,7,9],
      [9,10,6],
      [9,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.963,-5.158],[7.158,0.405]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.34,0.72],[4.42,6.34,0.58],[7.24,9.15,0.58],[10.05,11.97,0.58],[12.87,14.78,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.42,
    sill: true,
    ledge: 3.86,
    top: {"center":2.99,"width":4.9,"peak":17.81,"eave":15.27,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-69-amsterdam",
  name: "Marnixstraat 69",
  description: "De gevel aan de waterzijde is circa 5,98 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02645/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
