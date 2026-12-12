// Lauriergracht 76 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169944",
  origin: [120517.45,487204.15],
  groundHeight: 43.255,
  groundSamplePoints: [[3.642,-7.807],[4.763,-7.335],[2.521,-8.28],[4.05,-8.775]],
  groundNapM: 0.265,
  parts: [
  {
    vertices: [
      [0.876,-7.522,-0.55],
      [-4.915,5.104,-0.55],
      [-0.954,7.148,-0.55],
      [5.36,-5.631,-0.55],
      [-0.018,-5.574,-0.55],
      [4.349,-3.587,-0.55],
      [-0.954,7.148,13.683],
      [-4.915,5.104,13.721],
      [4.349,-3.587,13.684],
      [4.349,-3.587,10.978],
      [5.36,-5.631,11.172],
      [0.876,-7.522,11.052],
      [-0.018,-5.574,10.871],
      [-0.018,-5.574,13.725],
    ],
    faces: [
      [5,4,1],
      [1,2,5],
      [5,3,0],
      [4,5,0],
      [1,7,6],
      [6,2,1],
      [2,6,9],
      [9,5,2],
      [8,9,6],
      [5,9,3],
      [10,3,9],
      [11,0,3],
      [3,10,11],
      [12,1,4],
      [12,13,7],
      [1,12,7],
      [13,12,9],
      [9,8,13],
      [12,4,0],
      [0,11,12],
      [6,7,8],
      [13,8,7],
      [10,9,11],
      [12,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.875,-7.509],[5.359,-5.618]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.74,0.72],[4.93,7.29,0.65],[8.3,10.65,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.01,
    sill: false,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-76-amsterdam",
  name: "Lauriergracht 76",
  description: "De gevel aan de waterzijde is circa 4,87 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01690/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
