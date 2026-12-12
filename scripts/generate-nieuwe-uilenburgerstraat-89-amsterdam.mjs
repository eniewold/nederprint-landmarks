// Nieuwe Uilenburgerstraat 89 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170368",
  origin: [122174.9,487055.16],
  groundHeight: 44.753,
  groundSamplePoints: [[5.831,-8.604],[6.756,-7.972],[4.906,-9.235],[6.423,-9.471]],
  groundNapM: 1.763,
  courts: 0,
  parts: [
  {
    vertices: [
      [3.221,-8.765,-0.55],
      [-6.857,5.989,-0.55],
      [-2.779,8.746,-0.55],
      [-1.225,6.466,-0.55],
      [-1.587,6.218,-0.55],
      [6.92,-6.239,-0.55],
      [-5.175,3.528,-0.55],
      [-1.442,6.785,-0.55],
      [-1.225,6.466,5.553],
      [-1.442,6.785,3.191],
      [-1.442,6.785,5.551],
      [6.92,-6.239,5.41],
      [-1.587,6.218,5.304],
      [3.221,-8.765,2.873],
      [-5.175,3.528,2.768],
      [-5.175,3.528,2.741],
      [-6.857,5.989,2.497],
      [-2.779,8.746,2.997],
    ],
    faces: [
      [6,5,0],
      [4,1,2],
      [4,7,3],
      [5,6,4],
      [7,4,2],
      [1,4,6],
      [9,10,8],
      [3,7,9],
      [9,8,3],
      [4,12,5],
      [11,5,12],
      [12,4,3],
      [3,8,12],
      [13,0,5],
      [5,11,13],
      [15,6,0],
      [15,13,14],
      [13,15,0],
      [16,1,6],
      [6,15,16],
      [15,14,9],
      [10,9,14],
      [2,17,7],
      [9,7,17],
      [1,16,2],
      [17,2,16],
      [12,8,10],
      [13,11,14],
      [12,10,14],
      [12,14,11],
      [15,9,16],
      [17,16,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.22,-8.752],[6.919,-6.226]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.73,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: 3.37,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-uilenburgerstraat-89-amsterdam",
  name: "Nieuwe Uilenburgerstraat 89",
  description: "De gevel aan de waterzijde is circa 4,48 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03822/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
