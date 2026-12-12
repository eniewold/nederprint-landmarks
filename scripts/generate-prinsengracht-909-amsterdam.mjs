// Prinsengracht 909 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175586",
  origin: [121173.24,486195.96],
  groundHeight: 43.822,
  groundSamplePoints: [[-2.066,-9.262],[-1.051,-9.497],[-3.082,-9.028],[-2.303,-10.285]],
  groundNapM: 0.832,
  parts: [
  {
    vertices: [
      [-0.271,8.406,-0.55],
      [3.804,7.503,-0.55],
      [0.268,-8.404,-0.55],
      [-1.27,-8.063,-0.55],
      [-3.792,-7.466,-0.55],
      [3.347,5.449,-0.55],
      [-0.707,6.438,-0.55],
      [3.804,7.503,5.471],
      [-0.271,8.406,5.487],
      [-0.707,6.438,5.33],
      [0.268,-8.404,11.219],
      [3.347,5.449,5.307],
      [3.347,5.449,11.21],
      [-1.27,-8.063,11.211],
      [-0.707,6.438,11.187],
      [-3.792,-7.466,11.197],
    ],
    faces: [
      [6,1,5],
      [5,2,3],
      [3,4,6],
      [1,6,0],
      [5,3,6],
      [0,8,7],
      [7,1,0],
      [9,0,6],
      [0,9,8],
      [11,12,10],
      [2,5,11],
      [11,10,2],
      [13,3,2],
      [2,10,13],
      [9,14,12],
      [12,11,9],
      [9,6,4],
      [9,15,14],
      [15,9,4],
      [15,4,3],
      [3,13,15],
      [1,7,11],
      [11,5,1],
      [12,14,13],
      [13,10,12],
      [15,13,14],
      [8,9,7],
      [11,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.793,-7.478],[0.268,-8.416]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.08,0.72],[5.16,7.39,0.58],[8.29,10.52,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.16,
    sill: true,
    ledge: 4.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-909-amsterdam",
  name: "Prinsengracht 909",
  description: "De gevel aan de waterzijde is circa 4,17 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02586/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
