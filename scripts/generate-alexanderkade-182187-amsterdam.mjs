// Alexanderkade 182–187 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169755",
  origin: [123544.17,486564.06],
  groundHeight: 44.636,
  groundSamplePoints: [[5.769,-6.416],[6.428,-7.234],[2.268,-9.239],[9.27,-3.594]],
  groundNapM: 1.646,
  parts: [
  {
    vertices: [
      [2.969,11.405,-0.55],
      [11.921,0.278,-0.55],
      [-2.085,-11.013,-0.55],
      [-12.482,-1.025,-0.55],
      [-3.293,-9.851,-0.55],
      [10.842,1.619,-0.55],
      [10.842,1.619,8.891],
      [10.842,1.619,3.757],
      [2.969,11.405,8.862],
      [11.921,0.278,3.661],
      [-12.482,-1.025,8.897],
      [-3.293,-9.851,4.292],
      [-3.293,-9.851,8.923],
      [-2.085,-11.013,4.193],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,8,7],
      [7,5,0],
      [6,7,8],
      [5,7,9],
      [9,1,5],
      [3,10,8],
      [8,0,3],
      [11,3,4],
      [11,12,10],
      [3,11,10],
      [9,2,1],
      [2,9,13],
      [13,4,2],
      [4,13,11],
      [6,11,7],
      [11,6,12],
      [8,10,12],
      [12,6,8],
      [13,9,7],
      [7,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.081,-11.011],[11.924,0.28]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,3.11,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.75,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-182187-amsterdam",
  name: "Alexanderkade 182–187",
  description: "De gevel aan de waterzijde is circa 17,99 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00633/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
