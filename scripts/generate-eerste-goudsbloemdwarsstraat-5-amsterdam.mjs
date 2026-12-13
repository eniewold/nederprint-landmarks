// Eerste Goudsbloemdwarsstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169122",
  origin: [120846.66,488265.25],
  groundHeight: 43.374,
  groundSamplePoints: [[5.401,1.27],[5.677,0.102],[5.126,2.438],[6.423,1.51]],
  groundNapM: 0.384,
  parts: [
  {
    vertices: [
      [-4.639,1.38,-0.55],
      [3.536,3.307,-0.55],
      [4.638,-1.364,-0.55],
      [-3.536,-3.292,-0.55],
      [2.944,-1.764,-0.55],
      [-1.408,-2.791,-0.55],
      [-2.535,1.876,-0.55],
      [1.878,2.916,-0.55],
      [1.878,2.916,11.893],
      [1.878,2.916,9.149],
      [-2.535,1.876,11.775],
      [3.536,3.307,9.062],
      [-3.536,-3.292,9.149],
      [-1.408,-2.791,11.611],
      [4.638,-1.364,9.123],
      [-4.639,1.38,9.341],
      [2.944,-1.764,11.728],
      [2.944,-1.764,9.213],
    ],
    faces: [
      [6,3,0],
      [4,6,7],
      [7,1,2],
      [6,4,5],
      [3,6,5],
      [4,7,2],
      [6,10,9],
      [9,7,6],
      [8,9,10],
      [7,9,11],
      [11,1,7],
      [12,3,5],
      [5,13,12],
      [1,11,2],
      [14,2,11],
      [12,0,3],
      [0,12,15],
      [9,8,16],
      [16,17,9],
      [14,4,2],
      [4,14,17],
      [0,15,6],
      [10,6,15],
      [17,5,4],
      [17,16,13],
      [5,17,13],
      [11,9,14],
      [17,14,9],
      [13,15,12],
      [15,13,10],
      [8,10,16],
      [13,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.639,1.368],[-3.537,-3.304]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.42,2.92,0.52],[4.14,6.08,0.52],[7.45,9.38,0.52]],
    depth: 0.41,
    arch: 0,
    crown: 9.74,
    sill: false,
    ledge: 3.55,
  },
  {
    line: [[4.638,-1.376],[3.537,3.296]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.81,0.52],[4.0,5.7,0.52],[6.71,8.42,0.52]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-goudsbloemdwarsstraat-5-amsterdam",
  name: "Eerste Goudsbloemdwarsstraat 5 (Amsterdam)",
  description: "Eerste Goudsbloemdwarsstraat 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01826/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002540?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
