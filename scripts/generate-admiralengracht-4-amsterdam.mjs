// Admiralengracht 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012134650",
  origin: [118992.49,486477.25],
  groundHeight: 44.818,
  groundSamplePoints: [[-4.733,-0.469],[-4.952,1.745],[-4.514,-2.684],[-5.778,-0.573]],
  groundNapM: 1.828,
  parts: [
  {
    vertices: [
      [-3.828,4.084,-0.55],
      [2.945,4.754,-0.55],
      [3.822,-4.104,-0.55],
      [-2.952,-4.775,-0.55],
      [2.945,4.754,12.843],
      [-3.828,4.084,12.994],
      [3.822,-4.104,12.753],
      [-2.952,-4.775,12.904],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.828,4.093],[-2.952,-4.766]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.69,3.19,0.72],[4.11,6.11,0.65],[7.22,9.22,0.65],[10.33,12.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.87,
    sill: false,
    ledge: 3.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-4-amsterdam",
  name: "Admiralengracht 4",
  description: "De gevel aan de waterzijde is circa 8,9 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01128/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
