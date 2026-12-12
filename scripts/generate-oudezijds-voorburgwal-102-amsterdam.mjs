// Oudezijds Voorburgwal 102 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179014",
  origin: [121636.06,487394.55],
  groundHeight: 43.862,
  groundSamplePoints: [[8.182,-4.179],[8.866,-3.345],[7.498,-5.013],[8.994,-4.845]],
  groundNapM: 0.872,
  parts: [
  {
    vertices: [
      [8.507,-1.65,-0.55],
      [5.77,-4.986,-0.55],
      [-8.139,1.5,-0.55],
      [-6.289,5.125,-0.55],
      [7.081,-3.389,-0.55],
      [-7.191,3.361,-0.55],
      [8.507,-1.65,11.719],
      [-6.289,5.125,12.061],
      [-8.139,1.5,11.687],
      [5.77,-4.986,11.835],
      [-7.191,3.361,15.428],
      [7.081,-3.389,15.426],
    ],
    faces: [
      [5,1,2],
      [1,5,3],
      [3,0,4],
      [1,3,4],
      [3,7,6],
      [6,0,3],
      [8,2,1],
      [1,9,8],
      [7,3,5],
      [5,10,7],
      [0,6,4],
      [11,4,6],
      [8,5,2],
      [5,8,10],
      [4,11,9],
      [9,1,4],
      [9,10,8],
      [10,9,11],
      [6,7,11],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.77,-4.991],[8.507,-1.655]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.29,3.27,0.72],[4.3,6.27,0.58],[7.17,9.13,0.58],[10.03,12.0,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.92,
    sill: true,
    ledge: 4.02,
    top: {"center":2.16,"width":3.24,"peak":17.82,"eave":12.77,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-102-amsterdam",
  name: "Oudezijds Voorburgwal 102",
  description: "De gevel aan de waterzijde is circa 4,32 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02080/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
