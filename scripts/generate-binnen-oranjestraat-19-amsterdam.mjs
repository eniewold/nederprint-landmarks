// Binnen Oranjestraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176435",
  origin: [120925.72,488342.7],
  groundHeight: 43.841,
  groundSamplePoints: [[-3.064,2.856],[-1.752,4.267],[-4.376,1.444],[-3.833,3.571]],
  groundNapM: 0.851,
  parts: [
  {
    vertices: [
      [-0.538,-4.755,-0.55],
      [-4.701,-0.876,-0.55],
      [0.549,4.77,-0.55],
      [4.704,0.9,-0.55],
      [-4.701,-0.876,11.47],
      [-0.538,-4.755,11.41],
      [4.704,0.9,11.408],
      [0.549,4.77,11.469],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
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
    line: [[0.549,4.759],[-4.7,-0.886]],
    margin: 0.44,
    bays: 3,
    entrance: 2,
    storeys: [[0.75,3.25,0.587],[3.86,5.48,0.58],[6.58,8.2,0.58],[9.3,10.92,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.43,
    sill: true,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-oranjestraat-19-amsterdam",
  name: "Binnen Oranjestraat 19 (Amsterdam)",
  description: "Binnen Oranjestraat 19 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02365/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002942?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
