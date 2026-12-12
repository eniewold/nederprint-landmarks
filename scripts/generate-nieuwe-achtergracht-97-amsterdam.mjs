// Nieuwe Achtergracht 97 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181095",
  origin: [122465.4,486242.34],
  groundHeight: 43.874,
  groundSamplePoints: [[2.072,-6.842],[3.415,-6.431],[0.728,-7.252],[2.378,-7.846]],
  groundNapM: 0.884,
  parts: [
  {
    vertices: [
      [-4.368,4.749,-0.55],
      [1.009,6.374,-0.55],
      [4.361,-4.728,-0.55],
      [-1.014,-6.369,-0.55],
      [1.009,6.374,17.698],
      [-4.368,4.749,17.606],
      [4.361,-4.728,17.613],
      [-1.014,-6.369,17.519],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-1.01,-6.371],[4.365,-4.73]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.73,0.65],[6.74,8.51,0.65],[9.52,11.29,0.65],[12.3,14.08,0.65],[15.09,16.86,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.5,
    sill: false,
    ledge: 3.29,
    top: {"center":2.81,"width":4.54,"peak":20.39,"eave":17.35,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-97-amsterdam",
  name: "Nieuwe Achtergracht 97",
  description: "De gevel aan de waterzijde is circa 5,62 m breed met tuitgevel. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02330/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
