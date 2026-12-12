// Jan Vrijmanstraat 19 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160654",
  origin: [128649.44,484878.23],
  groundHeight: 44.909,
  groundSamplePoints: [[4.524,5.166],[5.537,4.275],[3.512,6.057],[5.218,5.954]],
  groundNapM: 1.919,
  parts: [
  {
    vertices: [
      [-1.603,-5.931,-0.55],
      [-5.665,-2.352,-0.55],
      [1.608,5.936,-0.55],
      [5.657,2.372,-0.55],
      [-5.665,-2.352,9.24],
      [-1.603,-5.931,9.307],
      [5.657,2.372,9.054],
      [1.608,5.936,8.986],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[5.657,2.371],[1.608,5.935]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.64,0.65],[6.65,8.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.97,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-vrijmanstraat-19-amsterdam",
  name: "Jan Vrijmanstraat 19",
  description: "De gevel aan de waterzijde is circa 5,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02068/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
