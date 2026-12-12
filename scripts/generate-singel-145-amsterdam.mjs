// Singel 145 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175823",
  origin: [121160.27,487559.42],
  groundHeight: 43.884,
  groundSamplePoints: [[-5.42,3.584],[-5.945,2.76],[-4.895,4.409],[-6.306,4.148]],
  groundNapM: 0.894,
  parts: [
  {
    vertices: [
      [5.42,-1.297,-0.55],
      [3.145,-4.479,-0.55],
      [-5.33,1.196,-0.55],
      [-3.23,4.496,-0.55],
      [-4.202,2.967,-0.55],
      [4.436,-2.674,-0.55],
      [-3.23,4.496,11.778],
      [-4.202,2.967,14.667],
      [3.145,-4.479,11.152],
      [4.436,-2.674,14.684],
      [5.42,-1.297,11.986],
      [-5.33,1.196,11.324],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [6,3,4],
      [4,7,6],
      [5,9,8],
      [8,1,5],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [11,4,2],
      [4,11,7],
      [0,10,5],
      [9,5,10],
      [7,11,8],
      [8,9,7],
      [6,7,9],
      [9,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.231,4.509],[-5.331,1.21]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.38,0.72],[4.46,6.34,0.58],[7.24,9.12,0.58],[10.02,11.9,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.54,
    sill: true,
    ledge: 3.9,
    top: {"center":1.96,"width":2.83,"peak":17.04,"eave":12.39,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-145-amsterdam",
  name: "Singel 145",
  description: "De gevel aan de waterzijde is circa 3,91 m breed met halsgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00362/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
