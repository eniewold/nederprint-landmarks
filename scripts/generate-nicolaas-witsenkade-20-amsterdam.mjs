// Nicolaas Witsenkade 20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180402",
  origin: [121481.57,485726.6],
  groundHeight: 43.595,
  groundSamplePoints: [[-0.945,-9.2],[0.679,-9.345],[-2.57,-9.055],[-1.039,-10.246]],
  groundNapM: 0.605,
  parts: [
  {
    vertices: [
      [0.102,-8.001,-0.55],
      [-4.074,-7.564,-0.55],
      [-2.469,8.022,-0.55],
      [1.731,7.589,-0.55],
      [1.785,8.126,-0.55],
      [4.072,7.891,-0.55],
      [2.423,-8.142,-0.55],
      [0.109,-7.9,-0.55],
      [-2.479,-7.73,-0.55],
      [-4.029,-7.129,-0.55],
      [0.109,-7.9,16.533],
      [2.423,-8.142,16.525],
      [0.102,-8.001,16.535],
      [1.785,8.126,16.139],
      [1.731,7.589,16.152],
      [4.072,7.891,16.132],
      [-2.469,8.022,16.166],
      [-4.074,-7.564,14.08],
      [-2.479,-7.73,16.543],
      [-4.029,-7.129,13.974],
      [-4.029,-7.129,16.538],
      [-2.314,-7.066,16.527],
    ],
    faces: [
      [8,1,9],
      [9,2,3],
      [3,4,5],
      [3,6,7],
      [7,0,8],
      [7,9,3],
      [6,3,5],
      [9,7,8],
      [11,7,6],
      [7,11,10],
      [7,10,0],
      [12,0,10],
      [13,4,3],
      [3,14,13],
      [4,13,15],
      [15,5,4],
      [5,15,6],
      [11,6,15],
      [2,16,14],
      [14,3,2],
      [17,1,8],
      [8,18,17],
      [19,9,1],
      [1,17,19],
      [20,19,21],
      [19,2,9],
      [19,20,16],
      [2,19,16],
      [12,8,0],
      [8,12,18],
      [17,21,19],
      [21,17,18],
      [16,20,21],
      [15,13,14],
      [10,11,14],
      [18,12,10],
      [14,16,21],
      [15,14,11],
      [21,18,10],
      [10,14,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.074,-7.566],[2.423,-8.145]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.61,0.72],[4.69,6.8,0.58],[7.7,9.81,0.58],[10.71,12.82,0.58],[13.72,15.83,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.47,
    sill: true,
    ledge: 4.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-20-amsterdam",
  name: "Nicolaas Witsenkade 20",
  description: "De gevel aan de waterzijde is circa 6,52 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00832/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
