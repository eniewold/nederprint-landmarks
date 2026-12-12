// Keizersgracht 298–300 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169019",
  origin: [120745.44,487100.19],
  groundHeight: 43.962,
  groundSamplePoints: [[10.889,-0.642],[10.793,-2.718],[10.984,1.434],[11.938,-0.69]],
  groundNapM: 0.972,
  parts: [
  {
    vertices: [
      [-9.786,-3.535,-0.55],
      [-9.274,4.762,-0.55],
      [9.733,3.588,-0.55],
      [9.717,3.506,-0.55],
      [9.35,-4.716,-0.55],
      [7.176,-4.582,-0.55],
      [7.748,3.71,-0.55],
      [7.748,3.71,19.908],
      [7.748,3.71,19.021],
      [-9.274,4.762,19.951],
      [9.733,3.588,19.05],
      [9.717,3.506,19.049],
      [7.176,-4.582,19.839],
      [7.176,-4.582,18.988],
      [-9.786,-3.535,19.882],
      [9.35,-4.716,19.019],
    ],
    faces: [
      [5,0,1],
      [6,2,3],
      [3,4,5],
      [5,1,6],
      [6,3,5],
      [1,9,8],
      [8,6,1],
      [7,8,9],
      [6,8,2],
      [10,2,8],
      [2,10,11],
      [11,3,2],
      [8,7,12],
      [12,13,8],
      [14,1,0],
      [1,14,9],
      [13,0,5],
      [13,12,14],
      [0,13,14],
      [3,11,15],
      [15,4,3],
      [13,5,4],
      [4,15,13],
      [7,9,12],
      [14,12,9],
      [10,8,11],
      [13,15,11],
      [13,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.349,-4.732],[9.731,3.572]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.01,0.72],[4.2,6.22,0.65],[7.23,9.25,0.65],[10.26,12.28,0.65],[13.29,15.31,0.65],[16.32,18.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 18.98,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-298300-amsterdam",
  name: "Keizersgracht 298–300",
  description: "De gevel aan de waterzijde is circa 8,31 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00744/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
