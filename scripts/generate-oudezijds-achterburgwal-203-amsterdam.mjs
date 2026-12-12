// Oudezijds Achterburgwal 203 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180278",
  origin: [121537.06,487022.2],
  groundHeight: 43.829,
  groundSamplePoints: [[-6.589,2.264],[-7.229,1.121],[-5.949,3.406],[-7.505,2.777]],
  groundNapM: 0.839,
  parts: [
  {
    vertices: [
      [-4.134,3.878,-0.55],
      [6.323,0.833,-0.55],
      [4.552,-3.968,-0.55],
      [-6.694,-0.692,-0.55],
      [-5.3,1.797,-0.55],
      [5.485,-1.438,-0.55],
      [-4.134,3.878,13.623],
      [-5.3,1.797,17.542],
      [-6.694,-0.692,12.954],
      [6.323,0.833,13.465],
      [5.485,-1.438,17.529],
      [4.552,-3.968,13.093],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [1,9,5],
      [10,5,9],
      [8,3,2],
      [2,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [11,10,7],
      [7,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.131,3.889],[-6.691,-0.681]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.74,0.72],[3.93,5.66,0.65],[6.67,8.4,0.65],[9.41,11.14,0.65],[12.15,13.87,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.51,
    sill: false,
    ledge: 3.26,
    top: {"center":2.62,"width":4.16,"peak":17.34,"eave":14.36,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-203-amsterdam",
  name: "Oudezijds Achterburgwal 203",
  description: "De gevel aan de waterzijde is circa 5,24 m breed met tuitgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01379/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
