// Eerste Goudsbloemdwarsstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169669",
  origin: [120836.16,488252.13],
  groundHeight: 43.241,
  groundSamplePoints: [[3.771,0.88],[3.987,-0.105],[3.556,1.864],[4.797,1.105]],
  groundNapM: 0.251,
  parts: [
  {
    vertices: [
      [-2.932,1.367,-0.55],
      [2.022,2.571,-0.55],
      [2.884,-1.367,-0.55],
      [-1.978,-2.551,-0.55],
      [2.022,2.571,11.336],
      [-2.932,1.367,11.309],
      [2.884,-1.367,11.377],
      [-1.978,-2.551,11.351],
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
    line: [[2.884,-1.378],[2.021,2.56]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.12,0.72],[5.2,7.48,0.58],[8.38,10.66,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.3,
    sill: true,
    ledge: 4.64,
  },
  {
    line: [[-2.932,1.355],[-1.979,-2.562]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.12,0.72],[5.2,7.47,0.58],[8.37,10.64,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-goudsbloemdwarsstraat-12-amsterdam",
  name: "Eerste Goudsbloemdwarsstraat 12 (Amsterdam)",
  description: "Eerste Goudsbloemdwarsstraat 12 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01824/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002540?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
