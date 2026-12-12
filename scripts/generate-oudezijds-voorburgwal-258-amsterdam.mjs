// Oudezijds Voorburgwal 258 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179960",
  origin: [121485.63,487197.55],
  groundHeight: 43.78,
  groundSamplePoints: [[9.4,-4.305],[9.955,-3.423],[8.846,-5.187],[10.29,-4.864]],
  groundNapM: 0.79,
  parts: [
  {
    vertices: [
      [9.362,-1.835,-0.55],
      [7.146,-5.363,-0.55],
      [-9.234,1.878,-0.55],
      [-7.678,5.4,-0.55],
      [0.218,-2.3,-0.55],
      [-0.345,-2.051,-0.55],
      [0.077,2.107,-0.55],
      [1.842,1.358,-0.55],
      [-0.345,-2.051,15.101],
      [-0.345,-2.051,12.616],
      [0.218,-2.3,15.295],
      [1.842,1.358,15.462],
      [1.842,1.358,15.18],
      [0.218,-2.3,15.651],
      [7.146,-5.363,15.765],
      [-7.678,5.4,12.654],
      [-9.234,1.878,12.459],
      [0.077,2.107,12.796],
      [9.362,-1.835,15.58],
      [0.077,2.107,14.577],
    ],
    faces: [
      [6,2,3],
      [1,7,0],
      [7,1,4],
      [2,6,5],
      [5,7,4],
      [7,5,6],
      [9,5,4],
      [9,10,8],
      [10,9,4],
      [11,12,10],
      [10,13,11],
      [10,4,1],
      [10,14,13],
      [14,10,1],
      [16,3,2],
      [3,16,15],
      [3,15,6],
      [17,6,15],
      [0,18,1],
      [14,1,18],
      [16,2,5],
      [5,9,16],
      [19,17,9],
      [9,8,19],
      [17,19,12],
      [7,6,17],
      [17,12,7],
      [12,11,18],
      [0,7,12],
      [12,18,0],
      [15,16,17],
      [9,17,16],
      [8,10,12],
      [12,19,8],
      [13,14,11],
      [18,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.149,-5.351],[9.366,-1.823]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.46,3.32,0.72],[4.18,6.12,0.58],[7.58,9.53,0.58],[10.42,12.36,0.58],[13.2,15.14,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.57,
    sill: true,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-258-amsterdam",
  name: "Oudezijds Voorburgwal 258",
  description: "De gevel aan de waterzijde is circa 4,17 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02129/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
