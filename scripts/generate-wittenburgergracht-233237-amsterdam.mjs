// Wittenburgergracht 233–237 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180566",
  origin: [123179.43,486962.49],
  groundHeight: 45.034,
  groundSamplePoints: [[-3.681,-6.087],[-2.856,-6.559],[-4.506,-5.615],[-4.202,-6.998]],
  groundNapM: 2.044,
  parts: [
  {
    vertices: [
      [1.399,5.915,-0.55],
      [4.639,3.928,-0.55],
      [-1.359,-5.85,-0.55],
      [-4.661,-3.961,-0.55],
      [4.639,3.928,12.885],
      [1.399,5.915,12.886],
      [-1.359,-5.85,12.828],
      [-4.661,-3.961,12.829],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.661,-3.971],[-1.36,-5.86]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.02,0.72],[4.21,6.18,0.65],[7.19,9.17,0.65],[10.18,12.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.79,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "wittenburgergracht-233237-amsterdam",
  name: "Wittenburgergracht 233–237",
  description: "De gevel aan de waterzijde is circa 3,8 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01558/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
