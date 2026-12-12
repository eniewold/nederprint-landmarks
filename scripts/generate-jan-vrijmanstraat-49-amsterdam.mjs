// Jan Vrijmanstraat 49 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159664",
  origin: [128727.62,484809.51],
  groundHeight: 44.911,
  groundSamplePoints: [[4.519,5.143],[5.535,4.253],[3.502,6.033],[5.21,5.933]],
  groundNapM: 1.921,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.596,5.909,-0.55],
      [5.664,2.347,-0.55],
      [-1.604,-5.912,-0.55],
      [-5.656,-2.347,-0.55],
      [5.664,2.347,9.008],
      [1.596,5.909,8.983],
      [-1.604,-5.912,9.213],
      [-5.656,-2.347,9.188],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.663,2.347],[1.596,5.907]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.64,0.65],[6.65,8.32,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.96,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-vrijmanstraat-49-amsterdam",
  name: "Jan Vrijmanstraat 49",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000149/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
