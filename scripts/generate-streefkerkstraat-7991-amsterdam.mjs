// Streefkerkstraat 79–91 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012068320",
  origin: [127595.49,478572.01],
  groundHeight: 41.947,
  groundSamplePoints: [[0.006,9.625],[2.927,9.622],[-2.915,9.628],[0.007,10.675]],
  groundNapM: -1.043,
  parts: [
  {
    vertices: [
      [5.849,-8.278,-0.55],
      [-5.849,-8.275,-0.55],
      [-5.837,8.281,-0.55],
      [5.847,8.27,-0.55],
      [-5.849,-8.275,11.204],
      [5.849,-8.278,11.236],
      [5.847,8.27,11.244],
      [-5.837,8.281,11.212],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.847,8.269],[-5.838,8.281]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.61,0.72],[3.8,5.37,0.65],[6.38,7.96,0.65],[8.97,10.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.18,
    sill: false,
    ledge: 3.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "streefkerkstraat-7991-amsterdam",
  name: "Streefkerkstraat 79–91",
  description: "De gevel aan de waterzijde is circa 11,69 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_07-40-24_00513/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
