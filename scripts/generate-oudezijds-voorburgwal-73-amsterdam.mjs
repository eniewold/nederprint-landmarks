// Oudezijds Voorburgwal 73 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178397",
  origin: [121741.23,487444.88],
  groundHeight: 44.196,
  groundSamplePoints: [[-7.225,3.513],[-7.919,2.505],[-6.532,4.521],[-8.09,4.108]],
  groundNapM: 1.206,
  parts: [
  {
    vertices: [
      [-4.821,4.684,-0.55],
      [-4.725,4.769,-0.55],
      [7.149,-0.456,-0.55],
      [5.071,-4.887,-0.55],
      [4.968,-4.872,-0.55],
      [-7.327,0.658,-0.55],
      [-7.26,0.751,-0.55],
      [-7.436,0.83,-0.55],
      [-6.145,2.731,-0.55],
      [5.981,-2.946,-0.55],
      [4.968,-4.872,14.017],
      [5.071,-4.887,14.061],
      [5.981,-2.946,17.27],
      [-4.821,4.684,13.004],
      [-6.145,2.731,17.402],
      [-4.725,4.769,12.782],
      [-7.327,0.658,13.847],
      [7.149,-0.456,12.084],
      [-7.436,0.83,14.011],
      [-7.26,0.751,14.014],
    ],
    faces: [
      [6,4,5],
      [6,7,8],
      [8,0,1],
      [1,2,9],
      [4,9,3],
      [9,8,1],
      [8,4,6],
      [4,8,9],
      [10,4,3],
      [3,11,10],
      [9,12,11],
      [11,3,9],
      [13,0,8],
      [8,14,13],
      [0,13,15],
      [15,1,0],
      [16,5,4],
      [4,10,16],
      [1,15,17],
      [17,2,1],
      [2,17,9],
      [12,9,17],
      [18,8,7],
      [8,18,14],
      [18,7,6],
      [6,19,18],
      [16,6,5],
      [6,16,19],
      [13,14,12],
      [17,15,12],
      [13,12,15],
      [19,16,10],
      [10,11,12],
      [19,14,18],
      [14,10,12],
      [10,14,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.726,4.764],[-7.5,0.732]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.0,0.72],[5.08,7.4,0.58],[8.3,10.63,0.58],[11.53,13.85,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.49,
    sill: true,
    ledge: 4.52,
    top: {"center":2.45,"width":3.81,"peak":18.44,"eave":14.34,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-73-amsterdam",
  name: "Oudezijds Voorburgwal 73",
  description: "De gevel aan de waterzijde is circa 4,89 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01763/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
