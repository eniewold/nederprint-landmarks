// Nieuwe Prinsengracht 54 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170305",
  origin: [122353.62,486283.58],
  groundHeight: 44.012,
  groundSamplePoints: [[-2.491,9.066],[-1.295,9.422],[-3.687,8.711],[-2.79,10.073]],
  groundNapM: 1.022,
  parts: [
  {
    vertices: [
      [-4.501,7.064,-0.55],
      [0.282,8.487,-0.55],
      [4.142,-4.539,-0.55],
      [1.404,-5.35,-0.55],
      [2.82,-10.125,-0.55],
      [0.774,-10.733,-0.55],
      [-0.821,-5.353,-0.55],
      [3.951,-3.891,-0.55],
      [-4.501,7.064,17.735],
      [-0.821,-5.353,14.403],
      [-0.821,-5.353,16.97],
      [3.951,-3.891,14.42],
      [3.951,-3.891,17.02],
      [0.774,-10.733,14.344],
      [2.82,-10.125,14.351],
      [1.404,-5.35,14.403],
      [0.282,8.487,17.783],
      [4.142,-4.539,14.413],
    ],
    faces: [
      [7,0,1],
      [3,7,2],
      [3,4,5],
      [0,7,6],
      [6,7,3],
      [6,3,5],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [10,9,11],
      [11,12,10],
      [13,5,4],
      [4,14,13],
      [3,15,14],
      [14,4,3],
      [0,8,1],
      [16,1,8],
      [1,16,11],
      [11,7,1],
      [12,11,16],
      [15,3,2],
      [2,17,15],
      [13,6,5],
      [6,13,9],
      [7,11,17],
      [17,2,7],
      [8,10,12],
      [12,16,8],
      [13,14,15],
      [17,11,15],
      [9,13,15],
      [9,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.286,8.484],[-4.498,7.061]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.91,0.72],[4.99,7.33,0.58],[8.23,10.57,0.58],[11.47,13.81,0.58],[14.71,17.05,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.69,
    sill: true,
    ledge: 4.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-54-amsterdam",
  name: "Nieuwe Prinsengracht 54",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02394/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
