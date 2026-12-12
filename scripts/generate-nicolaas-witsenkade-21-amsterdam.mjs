// Nicolaas Witsenkade 21 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180403",
  origin: [121488.06,485725.76],
  groundHeight: 43.598,
  groundSamplePoints: [[-0.954,-9.035],[0.666,-9.179],[-2.575,-8.891],[-1.047,-10.081]],
  groundNapM: 0.608,
  parts: [
  {
    vertices: [
      [0.086,-7.739,-0.55],
      [0.075,-7.838,-0.55],
      [-4.075,-7.399,-0.55],
      [-2.526,7.679,-0.55],
      [1.599,7.255,-0.55],
      [1.698,8.218,-0.55],
      [4.048,7.976,-0.55],
      [2.407,-7.976,-0.55],
      [0.075,-7.838,13.569],
      [0.086,-7.739,13.566],
      [-4.075,-7.399,13.57],
      [1.698,8.218,13.057],
      [1.599,7.255,13.088],
      [4.048,7.976,13.056],
      [2.407,-7.976,13.565],
      [-2.526,7.679,13.089],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,6],
      [4,7,0],
      [3,0,2],
      [7,4,6],
      [0,9,1],
      [8,1,9],
      [8,2,1],
      [2,8,10],
      [11,5,4],
      [4,12,11],
      [5,11,13],
      [13,6,5],
      [6,13,7],
      [14,7,13],
      [3,15,12],
      [12,4,3],
      [15,3,2],
      [2,10,15],
      [14,0,7],
      [0,14,9],
      [10,8,9],
      [12,15,9],
      [13,11,12],
      [9,14,12],
      [10,9,15],
      [13,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.076,-7.402],[2.406,-7.978]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.69,0.72],[4.77,6.87,0.58],[7.77,9.88,0.58],[10.78,12.88,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.52,
    sill: true,
    ledge: 4.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-21-amsterdam",
  name: "Nicolaas Witsenkade 21",
  description: "De gevel aan de waterzijde is circa 6,51 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00834/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
