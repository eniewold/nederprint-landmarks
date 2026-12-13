// Korte Keizersdwarsstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182785",
  origin: [122025.72,487184.44],
  groundHeight: 44.891,
  groundSamplePoints: [[-3.632,3.234],[-4.461,2.351],[-2.804,4.118],[-4.398,3.952]],
  groundNapM: 1.901,
  parts: [
  {
    vertices: [
      [4.519,-0.841,-0.55],
      [0.661,-3.889,-0.55],
      [-4.304,0.543,-0.55],
      [-0.992,4.077,-0.55],
      [0.661,-3.889,8.474],
      [1.431,1.915,-0.55],
      [-2.314,2.667,-0.55],
      [1.431,1.915,8.461],
      [1.431,1.915,2.8],
      [-2.314,2.667,3.419],
      [-2.314,2.667,8.473],
      [-4.304,0.543,8.485],
      [-0.992,4.077,3.168],
      [4.519,-0.841,8.454],
    ],
    faces: [
      [1,5,0],
      [5,1,2],
      [5,6,3],
      [6,5,2],
      [9,10,7],
      [7,8,9],
      [9,6,2],
      [9,11,10],
      [11,9,2],
      [4,2,1],
      [2,4,11],
      [12,3,6],
      [6,9,12],
      [3,12,8],
      [8,5,3],
      [13,1,0],
      [1,13,4],
      [8,7,13],
      [0,5,8],
      [8,13,0],
      [12,9,8],
      [11,4,7],
      [7,10,11],
      [13,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.661,-3.888],[4.519,-0.84]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.59,0.534],[3.78,5.28,0.534],[6.29,7.78,0.534]],
    depth: 0.41,
    arch: 0,
    crown: 8.42,
    sill: false,
    ledge: 3.11,
  },
  {
    line: [[-0.991,4.078],[-4.304,0.544]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.59,0.526]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-keizersdwarsstraat-6-amsterdam",
  name: "Korte Keizersdwarsstraat 6 (Amsterdam)",
  description: "Korte Keizersdwarsstraat 6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004073?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
