// Noorderkerkstraat 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176958",
  origin: [120865.3,488116.28],
  groundHeight: 43.925,
  groundSamplePoints: [[0.922,-3.507],[3.647,-2.749],[-1.802,-4.265],[1.204,-4.518]],
  groundNapM: 0.935,
  parts: [
  {
    vertices: [
      [-6.099,0.666,-0.55],
      [5.004,3.74,-0.55],
      [6.008,-0.678,-0.55],
      [-4.888,-3.709,-0.55],
      [5.004,3.74,13.31],
      [-6.099,0.666,13.573],
      [6.008,-0.678,13.312],
      [-4.888,-3.709,13.571],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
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
    line: [[6.009,-0.69],[5.004,3.728]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.62,0.72],[4.7,6.75,0.58],[7.65,9.69,0.58],[10.59,12.64,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.28,
    sill: true,
    ledge: 4.14,
  },
  {
    line: [[-4.888,-3.722],[6.009,-0.69]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.63,0.549],[4.71,6.76,0.549],[7.66,9.72,0.549],[10.62,12.68,0.549]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "noorderkerkstraat-18-amsterdam",
  name: "Noorderkerkstraat 18 (Amsterdam)",
  description: "Noorderkerkstraat 18 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00545/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003889?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
