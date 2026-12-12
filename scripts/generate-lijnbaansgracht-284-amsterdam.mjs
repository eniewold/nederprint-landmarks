// Lijnbaansgracht 284 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172732",
  origin: [120906.18,486127.38],
  groundHeight: 43.763,
  groundSamplePoints: [[-2.633,-2.134],[-3.692,-0.852],[-1.573,-3.416],[-3.442,-2.803]],
  groundNapM: 0.773,
  parts: [
  {
    vertices: [
      [3.898,-0.731,-0.55],
      [0.526,-3.842,-0.55],
      [-3.711,1.285,-0.55],
      [-1.116,3.681,-0.55],
      [0.526,-3.842,11.483],
      [3.898,-0.731,11.398],
      [-1.116,3.681,11.418],
      [-3.711,1.285,11.483],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [7,2,1],
      [1,4,7],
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
    line: [[-3.711,1.29],[0.527,-3.838]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.68,0.72],[3.87,5.5,0.65],[6.51,8.15,0.65],[9.16,10.8,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.44,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-284-amsterdam",
  name: "Lijnbaansgracht 284",
  description: "De gevel aan de waterzijde is circa 6,65 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01513/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
