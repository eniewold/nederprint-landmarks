// Oudezijds Achterburgwal 167 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178645",
  origin: [121601.16,487136.58],
  groundHeight: 43.852,
  groundSamplePoints: [[-5.918,2.832],[-6.395,2.024],[-5.44,3.639],[-6.821,3.366]],
  groundNapM: 0.862,
  parts: [
  {
    vertices: [
      [5.519,-0.411,-0.55],
      [3.985,-3.827,-0.55],
      [-5.71,0.528,-0.55],
      [-3.799,3.759,-0.55],
      [-4.637,2.343,-0.55],
      [4.813,-1.983,-0.55],
      [-3.799,3.759,12.85],
      [-4.637,2.343,15.462],
      [3.985,-3.827,12.167],
      [4.813,-1.983,15.519],
      [5.519,-0.411,12.768],
      [-5.71,0.528,11.985],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [6,3,4],
      [4,7,6],
      [5,9,8],
      [8,1,5],
      [3,6,10],
      [10,0,3],
      [11,2,1],
      [1,8,11],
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
    line: [[-3.8,3.76],[-5.711,0.529]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.67,2.95,0.72],[4.13,5.65,0.58],[6.59,8.11,0.58],[9.01,10.53,0.58],[11.43,12.96,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.32,
    sill: true,
    ledge: 3.33,
    top: {"center":1.88,"width":2.67,"peak":18.61,"eave":13.17,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-167-amsterdam",
  name: "Oudezijds Achterburgwal 167",
  description: "De gevel aan de waterzijde is circa 3,75 m breed met tuitgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01457/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
