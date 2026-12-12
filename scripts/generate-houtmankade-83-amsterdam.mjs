// Houtmankade 83 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173107",
  origin: [120785.07,488955.61],
  groundHeight: 44.223,
  groundSamplePoints: [[-7.015,2.207],[-6.611,3.49],[-7.419,0.925],[-8.017,2.523]],
  groundNapM: 1.233,
  parts: [
  {
    vertices: [
      [-4.918,4.371,-0.55],
      [6.528,0.767,-0.55],
      [4.912,-4.364,-0.55],
      [-6.536,-0.761,-0.55],
      [6.04,0.921,-0.55],
      [4.287,-4.167,-0.55],
      [-5.571,2.3,-0.55],
      [-5.571,2.3,16.503],
      [-6.536,-0.761,15.619],
      [-4.918,4.371,15.772],
      [4.912,-4.364,15.166],
      [6.528,0.767,15.17],
      [4.287,-4.167,15.884],
      [4.287,-4.167,15.99],
      [4.408,-3.746,16.005],
      [6.04,0.921,15.815],
      [4.641,-1.277,16.661],
    ],
    faces: [
      [4,1,2],
      [5,3,6],
      [6,0,4],
      [4,2,5],
      [5,6,4],
      [8,6,3],
      [6,8,7],
      [9,0,6],
      [6,7,9],
      [1,11,10],
      [10,2,1],
      [8,3,5],
      [5,12,8],
      [10,5,2],
      [12,10,13],
      [5,10,12],
      [12,13,14],
      [0,9,4],
      [15,4,9],
      [4,15,11],
      [11,1,4],
      [14,10,16],
      [14,13,10],
      [15,16,11],
      [11,16,10],
      [12,14,8],
      [7,8,16],
      [14,16,8],
      [9,7,16],
      [16,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.919,4.367],[-6.536,-0.764]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.29,0.72],[4.48,6.48,0.65],[7.49,9.5,0.65],[10.51,12.51,0.65],[13.52,15.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.88,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-83-amsterdam",
  name: "Houtmankade 83",
  description: "De gevel aan de waterzijde is circa 5,38 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_003788/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
