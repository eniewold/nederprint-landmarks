// Herengracht 129 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167686",
  origin: [121090.03,487652.0],
  groundHeight: 43.614,
  groundSamplePoints: [[-4.685,4.565],[-5.916,2.38],[-6.215,3.988],[-6.831,2.896]],
  groundNapM: 0.624,
  parts: [
  {
    vertices: [
      [-5.356,0.632,-0.55],
      [-2.892,5.002,-0.55],
      [5.514,-0.78,-0.55],
      [2.682,-4.896,-0.55],
      [0.581,2.612,-0.55],
      [5.02,-1.497,-0.55],
      [-5.356,0.632,14.445],
      [2.682,-4.896,14.511],
      [0.581,2.612,11.311],
      [0.581,2.612,14.499],
      [2.516,0.135,14.514],
      [-2.892,5.002,14.47],
      [5.02,-1.497,14.534],
      [5.514,-0.78,11.813],
    ],
    faces: [
      [4,0,1],
      [4,2,5],
      [4,3,0],
      [3,4,5],
      [6,0,3],
      [3,7,6],
      [9,10,8],
      [6,1,0],
      [1,6,11],
      [1,11,8],
      [8,4,1],
      [9,8,11],
      [5,12,7],
      [7,3,5],
      [2,13,5],
      [12,5,13],
      [4,8,2],
      [13,2,8],
      [6,7,10],
      [9,11,6],
      [12,10,7],
      [10,9,6],
      [13,8,10],
      [10,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.893,4.995],[-5.356,0.625]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.97,0.72],[5.05,7.36,0.58],[8.26,10.57,0.58],[11.47,13.77,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.41,
    sill: true,
    ledge: 4.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-129-amsterdam",
  name: "Herengracht 129",
  description: "De gevel aan de waterzijde is circa 5,02 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00791/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
