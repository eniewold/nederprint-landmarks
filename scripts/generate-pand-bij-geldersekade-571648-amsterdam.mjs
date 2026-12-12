// Pand bij Geldersekade (571648) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571648",
  origin: [121932.87,487429.8],
  groundHeight: 44.6,
  groundSamplePoints: [[-7.21,5.61],[-6.75,7.243],[-7.67,3.978],[-8.221,5.895]],
  groundNapM: 1.61,
  parts: [
  {
    vertices: [
      [-4.992,8.513,-0.55],
      [7.859,-3.07,-0.55],
      [3.644,-7.678,-0.55],
      [-6.832,1.982,-0.55],
      [6.789,-2.106,-0.55],
      [6.878,-4.142,-0.55],
      [5.896,-5.216,-0.55],
      [-5.87,5.394,-0.55],
      [6.878,-4.142,15.636],
      [6.878,-4.142,15.533],
      [7.859,-3.07,15.604],
      [5.896,-5.216,18.159],
      [6.205,-2.863,15.65],
      [6.205,-2.863,14.651],
      [6.527,-3.824,15.538],
      [6.527,-3.824,15.645],
      [-6.832,1.982,13.032],
      [3.644,-7.678,12.568],
      [6.789,-2.106,12.933],
      [6.789,-2.106,15.63],
      [-4.992,8.513,13.157],
      [-5.87,5.394,18.377],
    ],
    faces: [
      [4,1,5],
      [4,6,2],
      [4,3,7],
      [7,0,4],
      [6,4,5],
      [3,4,2],
      [1,10,9],
      [9,5,1],
      [8,9,10],
      [5,9,6],
      [11,6,9],
      [12,13,14],
      [14,15,12],
      [17,3,2],
      [3,17,16],
      [18,19,10],
      [1,4,18],
      [18,10,1],
      [19,18,13],
      [13,12,19],
      [20,0,7],
      [7,21,20],
      [16,7,3],
      [7,16,21],
      [6,11,17],
      [17,2,6],
      [0,20,18],
      [18,4,0],
      [8,14,9],
      [14,8,15],
      [17,21,16],
      [21,17,11],
      [19,12,10],
      [8,10,15],
      [15,10,12],
      [18,20,13],
      [11,9,14],
      [13,20,11],
      [11,14,13],
      [21,11,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.991,8.509],[-6.831,1.979]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.89,0.72],[4.97,7.22,0.58],[8.12,10.37,0.58],[11.27,13.52,0.58]],
    depth: 0.26,
    arch: 0.35,
    crown: 14.16,
    sill: false,
    ledge: 4.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-geldersekade-571648-amsterdam",
  name: "Pand bij Geldersekade (571648)",
  description: "De gevel aan de waterzijde is circa 6,78 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03677/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
