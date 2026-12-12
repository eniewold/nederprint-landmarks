// Oudezijds Voorburgwal 139 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178927",
  origin: [121621.05,487296.38],
  groundHeight: 44.138,
  groundSamplePoints: [[-3.397,2.03],[-3.947,1.244],[-2.847,2.817],[-4.258,2.632]],
  groundNapM: 1.148,
  parts: [
  {
    vertices: [
      [-3.39,-0.317,-0.55],
      [-3.34,-0.272,-0.55],
      [-1.191,2.829,-0.55],
      [3.365,0.329,-0.55],
      [1.219,-2.845,-0.55],
      [-3.085,0.097,-0.55],
      [-0.784,2.606,-0.55],
      [2.168,-1.44,-0.55],
      [-3.34,-0.272,9.837],
      [-3.39,-0.317,9.758],
      [1.219,-2.845,10.257],
      [-1.191,2.829,10.396],
      [-3.085,0.097,10.381],
      [2.168,-1.44,12.318],
      [3.365,0.329,10.873],
      [-0.784,2.606,11.007],
      [-1.024,0.592,12.258],
    ],
    faces: [
      [5,2,6],
      [6,3,7],
      [1,4,0],
      [7,5,6],
      [5,4,1],
      [4,5,7],
      [0,9,1],
      [8,1,9],
      [9,0,4],
      [4,10,9],
      [12,2,5],
      [2,12,11],
      [3,14,7],
      [13,7,14],
      [7,13,10],
      [10,4,7],
      [8,5,1],
      [5,8,12],
      [6,15,14],
      [14,3,6],
      [2,11,6],
      [15,6,11],
      [8,9,10],
      [10,13,16],
      [10,12,8],
      [12,10,16],
      [13,14,16],
      [15,16,14],
      [12,15,11],
      [15,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.191,2.829],[-3.391,-0.316]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.91,0.72],[4.99,7.1,0.58],[8.0,10.11,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.75,
    sill: true,
    ledge: 4.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-139-amsterdam",
  name: "Oudezijds Voorburgwal 139",
  description: "De gevel aan de waterzijde is circa 3,84 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01725/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
