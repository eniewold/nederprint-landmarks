// Brantasgracht 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012101976",
  origin: [123525.4,488008.44],
  groundHeight: 43.56,
  groundSamplePoints: [[6.043,-1.892],[5.725,-2.972],[6.36,-0.812],[7.05,-2.188]],
  groundNapM: 0.57,
  parts: [
  {
    vertices: [
      [4.116,-3.665,-0.55],
      [-5.446,-0.806,-0.55],
      [-4.137,3.653,-0.55],
      [5.44,0.839,-0.55],
      [-0.129,-2.396,-0.55],
      [1.422,2.02,-0.55],
      [1.422,2.02,15.288],
      [1.422,2.02,12.438],
      [-4.137,3.653,15.165],
      [5.44,0.839,12.396],
      [-5.446,-0.806,15.168],
      [-0.129,-2.396,12.491],
      [-0.129,-2.396,15.286],
      [4.116,-3.665,12.446],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [2,8,7],
      [7,5,2],
      [6,7,8],
      [5,7,9],
      [9,3,5],
      [8,2,1],
      [1,10,8],
      [11,1,4],
      [11,12,10],
      [1,11,10],
      [3,9,0],
      [13,0,9],
      [13,4,0],
      [4,13,11],
      [7,6,11],
      [12,11,6],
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
    line: [[4.112,-3.671],[5.383,0.649]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.91,0.72],[4.1,5.97,0.65],[6.98,8.85,0.65],[9.86,11.73,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.37,
    sill: false,
    ledge: 3.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "brantasgracht-16-amsterdam",
  name: "Brantasgracht 16",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02465/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
