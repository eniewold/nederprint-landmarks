// Werktuigstraat 66 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249208",
  origin: [121821.93,491240.23],
  groundHeight: 44.251,
  groundSamplePoints: [[1.328,4.78],[0.312,5.062],[2.343,4.499],[1.608,5.792]],
  groundNapM: 1.261,
  parts: [
  {
    vertices: [
      [1.069,-4.036,-0.55],
      [-2.991,-2.912,-0.55],
      [-1.062,4.057,-0.55],
      [2.998,2.932,-0.55],
      [-2.991,-2.912,6.797],
      [1.069,-4.036,6.771],
      [2.998,2.932,6.903],
      [-1.062,4.057,6.929],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.997,2.917],[-1.063,4.042]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.16,0.72],[4.35,6.22,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.86,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "werktuigstraat-66-amsterdam",
  name: "Werktuigstraat 66",
  description: "De gevel aan de waterzijde is circa 4,21 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_02404/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
