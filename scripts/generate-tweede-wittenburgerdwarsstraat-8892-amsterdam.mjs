// Tweede Wittenburgerdwarsstraat 88–92 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180547",
  origin: [123338.43,487132.24],
  groundHeight: 44.885,
  groundSamplePoints: [[5.065,5.046],[6.685,3.421],[3.446,6.67],[5.809,5.787]],
  groundNapM: 1.895,
  parts: [
  {
    vertices: [
      [-0.861,-7.33,-0.55],
      [-7.338,-0.832,-0.55],
      [0.87,7.353,-0.55],
      [7.349,0.853,-0.55],
      [-0.064,-6.536,-0.55],
      [-6.374,0.129,-0.55],
      [-6.374,0.129,14.367],
      [-6.374,0.129,11.551],
      [-0.064,-6.536,11.526],
      [-0.064,-6.536,14.378],
      [7.349,0.853,14.407],
      [0.87,7.353,14.396],
      [-7.338,-0.832,11.522],
      [-0.861,-7.33,11.502],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [9,7,8],
      [7,9,6],
      [8,4,3],
      [8,10,9],
      [10,8,3],
      [7,6,11],
      [2,5,7],
      [7,11,2],
      [2,11,3],
      [10,3,11],
      [1,12,5],
      [7,5,12],
      [13,1,0],
      [1,13,12],
      [13,0,4],
      [4,8,13],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.348,0.843],[0.87,7.342]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.71,0.72],[3.9,5.59,0.65],[6.6,8.3,0.65],[9.31,11.01,0.65],[12.02,13.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.36,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-wittenburgerdwarsstraat-8892-amsterdam",
  name: "Tweede Wittenburgerdwarsstraat 88–92",
  description: "De gevel aan de waterzijde is circa 9,18 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00847/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
