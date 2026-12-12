// Oudezijds Voorburgwal 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177964",
  origin: [121816.04,487543.8],
  groundHeight: 44.032,
  groundSamplePoints: [[-8.657,5.163],[-8.122,5.995],[-9.192,4.331],[-9.54,5.731]],
  groundNapM: 1.042,
  parts: [
  {
    vertices: [
      [-8.182,3.408,-0.55],
      [-6.607,5.125,-0.55],
      [-6.213,5.96,-0.55],
      [8.538,-2.715,-0.55],
      [6.533,-6.127,-0.55],
      [-8.59,2.773,-0.55],
      [2.993,0.547,-0.55],
      [0.842,-2.778,-0.55],
      [-7.327,4.34,-0.55],
      [6.533,-6.127,7.948],
      [8.538,-2.715,8.089],
      [-6.607,5.125,14.523],
      [-7.327,4.34,16.207],
      [-8.59,2.773,12.74],
      [0.842,-2.778,8.079],
      [0.842,-2.778,12.795],
      [-6.213,5.96,13.038],
      [-8.182,3.408,14.053],
      [1.911,-1.125,8.147],
      [1.911,-1.125,16.218],
      [2.993,0.547,8.216],
      [2.993,0.547,13.003],
    ],
    faces: [
      [6,3,4],
      [0,7,5],
      [7,0,8],
      [1,2,6],
      [7,6,4],
      [7,1,6],
      [1,7,8],
      [3,10,9],
      [9,4,3],
      [11,1,8],
      [8,12,11],
      [14,5,7],
      [14,15,13],
      [5,14,13],
      [16,2,1],
      [1,11,16],
      [13,0,5],
      [0,13,17],
      [17,8,0],
      [8,17,12],
      [18,19,15],
      [15,14,18],
      [9,7,4],
      [7,9,14],
      [20,21,18],
      [19,18,21],
      [6,20,10],
      [10,3,6],
      [2,16,20],
      [20,6,2],
      [21,20,16],
      [15,19,12],
      [15,17,13],
      [17,15,12],
      [14,9,18],
      [20,18,10],
      [9,10,18],
      [12,19,11],
      [21,16,19],
      [11,19,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.452,6.097],[-8.591,2.769]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.8,0.72],[4.88,7.07,0.58],[7.97,10.15,0.58],[11.05,13.23,0.58]],
    depth: 0.26,
    arch: 0,
    crown: 13.87,
    sill: false,
    ledge: 4.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-25-amsterdam",
  name: "Oudezijds Voorburgwal 25",
  description: "De gevel aan de waterzijde is circa 3,96 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02005/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
