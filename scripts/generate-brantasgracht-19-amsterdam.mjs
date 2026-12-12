// Brantasgracht 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012113901",
  origin: [123553.5,488004.91],
  groundHeight: 43.678,
  groundSamplePoints: [[-6.074,1.778],[-5.76,2.848],[-6.387,0.708],[-7.081,2.073]],
  groundNapM: 0.688,
  parts: [
  {
    vertices: [
      [4.154,-3.537,-0.55],
      [-5.401,-0.735,-0.55],
      [-4.148,3.545,-0.55],
      [5.409,0.744,-0.55],
      [-0.157,-2.273,-0.55],
      [-3.414,-1.318,-0.55],
      [-2.158,2.962,-0.55],
      [1.148,1.993,-0.55],
      [-3.414,-1.318,14.851],
      [-0.157,-2.273,13.216],
      [-0.157,-2.273,15.877],
      [-4.148,3.545,12.227],
      [-5.401,-0.735,12.181],
      [4.154,-3.537,13.129],
      [5.409,0.744,13.081],
      [1.148,1.993,13.167],
      [1.148,1.993,15.942],
      [-2.158,2.962,14.901],
    ],
    faces: [
      [1,6,5],
      [6,1,2],
      [4,7,0],
      [7,3,0],
      [5,6,4],
      [7,4,6],
      [9,5,4],
      [9,10,8],
      [5,9,8],
      [12,2,1],
      [2,12,11],
      [12,1,5],
      [5,8,12],
      [3,14,0],
      [13,0,14],
      [7,15,14],
      [14,3,7],
      [6,17,15],
      [15,7,6],
      [16,15,17],
      [2,11,6],
      [17,6,11],
      [13,4,0],
      [4,13,9],
      [15,16,10],
      [10,9,15],
      [17,11,12],
      [12,8,17],
      [17,8,10],
      [10,16,17],
      [13,14,15],
      [15,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.151,3.539],[-5.405,-0.742]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.03,0.72],[4.22,6.2,0.65],[7.21,9.2,0.65],[10.21,12.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.83,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "brantasgracht-19-amsterdam",
  name: "Brantasgracht 19",
  description: "De gevel aan de waterzijde is circa 4,46 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02567/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
