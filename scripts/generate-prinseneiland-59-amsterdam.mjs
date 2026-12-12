// Prinseneiland 59 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177318",
  origin: [120930.8,488845.38],
  groundHeight: 44.111,
  groundSamplePoints: [[-3.418,0.111],[-3.558,-1.939],[-3.278,2.161],[-4.465,0.182]],
  groundNapM: 1.121,
  parts: [
  {
    vertices: [
      [-2.351,-4.078,-0.55],
      [-1.791,4.121,-0.55],
      [2.108,4.482,-0.55],
      [2.039,-1.849,-0.55],
      [1.875,-4.253,-0.55],
      [2.106,4.3,-0.55],
      [-0.211,-4.167,-0.55],
      [-1.689,4.131,-0.55],
      [-1.689,4.131,9.456],
      [-1.791,4.121,9.341],
      [2.108,4.482,9.137],
      [-2.351,-4.078,9.399],
      [1.875,-4.253,9.421],
      [2.039,-1.849,9.338],
      [-0.211,-4.167,11.844],
      [2.106,4.3,9.532],
      [2.106,4.3,9.627],
      [2.044,4.305,9.605],
      [0.216,3.424,11.686],
    ],
    faces: [
      [6,3,4],
      [3,6,0],
      [3,1,7],
      [7,2,5],
      [1,3,0],
      [3,7,5],
      [1,9,7],
      [8,7,9],
      [7,8,10],
      [10,2,7],
      [9,1,0],
      [0,11,9],
      [3,13,4],
      [12,4,13],
      [12,6,4],
      [6,12,14],
      [15,16,17],
      [2,10,5],
      [15,5,10],
      [16,15,10],
      [11,0,6],
      [6,14,11],
      [5,15,13],
      [13,3,5],
      [17,16,10],
      [8,18,17],
      [17,10,8],
      [18,8,9],
      [18,11,14],
      [11,18,9],
      [14,12,13],
      [17,18,15],
      [13,15,18],
      [14,13,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.791,4.119],[-2.351,-4.081]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.09,0.72],[4.28,6.27,0.65],[7.28,9.28,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.92,
    sill: false,
    ledge: 3.61,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-59-amsterdam",
  name: "Prinseneiland 59",
  description: "De gevel aan de waterzijde is circa 8,22 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00684/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
