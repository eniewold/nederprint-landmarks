// Keizersgracht 667 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178666",
  origin: [121571.15,486316.85],
  groundHeight: 44.041,
  groundSamplePoints: [[1.419,-5.002],[0.259,-5.356],[1.725,-6.006],[0.565,-6.36]],
  groundNapM: 1.051,
  parts: [
  {
    vertices: [
      [-3.324,3.007,-0.55],
      [1.276,4.435,-0.55],
      [3.345,-2.99,-0.55],
      [-1.297,-4.406,-0.55],
      [3.143,-2.266,-0.55],
      [-1.499,-3.666,-0.55],
      [-1.159,3.68,-0.55],
      [-1.159,3.68,15.136],
      [-3.324,3.007,12.286],
      [1.276,4.435,11.929],
      [-1.499,-3.666,12.989],
      [-1.499,-3.666,12.134],
      [-1.297,-4.406,12.007],
      [3.345,-2.99,12.103],
      [3.143,-2.266,12.182],
      [3.143,-2.266,13.065],
      [2.479,-2.466,13.054],
      [-1.131,-3.555,12.995],
      [-1.131,-3.555,12.617],
      [-0.487,-2.841,13.646],
      [0.354,-1.344,15.189],
    ],
    faces: [
      [5,2,3],
      [5,0,6],
      [6,1,4],
      [2,5,4],
      [5,6,4],
      [0,8,6],
      [7,6,8],
      [6,7,9],
      [9,1,6],
      [12,5,3],
      [11,12,10],
      [5,12,11],
      [11,0,5],
      [0,11,8],
      [12,3,2],
      [2,13,12],
      [1,9,4],
      [14,4,9],
      [14,16,15],
      [11,10,18],
      [17,18,10],
      [18,17,19],
      [14,15,13],
      [2,4,13],
      [14,13,4],
      [7,20,9],
      [14,9,20],
      [16,14,20],
      [8,19,20],
      [20,7,8],
      [19,11,18],
      [11,19,8],
      [13,15,16],
      [16,20,19],
      [17,10,12],
      [12,13,16],
      [12,19,17],
      [19,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.296,-4.419],[3.345,-3.002]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.98,0.72],[4.17,6.11,0.65],[7.12,9.06,0.65],[10.07,12.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.65,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-667-amsterdam",
  name: "Keizersgracht 667",
  description: "De gevel aan de waterzijde is circa 4,85 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01034/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
