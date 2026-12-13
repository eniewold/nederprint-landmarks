// Noorderstraat 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179994",
  origin: [121314.39,486065.13],
  groundHeight: 43.974,
  groundSamplePoints: [[0.953,4.249],[-0.595,4.598],[2.501,3.9],[1.184,5.273]],
  groundNapM: 0.984,
  parts: [
  {
    vertices: [
      [2.424,-3.647,-0.55],
      [-3.751,-2.201,-0.55],
      [-2.439,3.643,-0.55],
      [3.753,2.247,-0.55],
      [-3.751,-2.201,12.073],
      [2.424,-3.647,11.959],
      [3.753,2.247,12.174],
      [-2.439,3.643,12.287],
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
    line: [[-3.752,-2.214],[2.423,-3.661]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.34,0.656],[5.42,7.92,0.58],[8.82,11.32,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.96,
    sill: true,
    ledge: 4.86,
  },
  {
    line: [[3.752,2.234],[-2.44,3.63]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.26,0.656],[4.34,6.13,0.58],[7.03,8.82,0.58],[9.72,11.5,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "noorderstraat-27-amsterdam",
  name: "Noorderstraat 27 (Amsterdam)",
  description: "Noorderstraat 27 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01118/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003892?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
