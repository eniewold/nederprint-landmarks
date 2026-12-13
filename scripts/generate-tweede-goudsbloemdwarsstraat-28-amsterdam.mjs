// Tweede Goudsbloemdwarsstraat 28 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172503",
  origin: [120743.5,488176.0],
  groundHeight: 43.443,
  groundSamplePoints: [[4.257,1.031],[4.539,-0.002],[3.974,2.063],[5.269,1.307]],
  groundNapM: 0.453,
  parts: [
  {
    vertices: [
      [-2.551,-2.77,-0.55],
      [-3.507,1.399,-0.55],
      [2.535,2.792,-0.55],
      [3.519,-1.378,-0.55],
      [2.689,2.139,-0.55],
      [-3.283,0.425,-0.55],
      [-2.551,-2.77,12.714],
      [3.519,-1.378,12.673],
      [-3.283,0.425,12.628],
      [-3.283,0.425,13.603],
      [0.851,1.493,12.597],
      [0.851,1.493,13.247],
      [2.535,2.792,10.545],
      [-3.507,1.399,10.567],
      [1.273,1.812,12.588],
      [2.689,2.139,12.578],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [7,0,3],
      [0,7,6],
      [8,5,0],
      [0,6,8],
      [11,8,10],
      [8,11,9],
      [1,13,12],
      [12,2,1],
      [13,1,5],
      [8,9,13],
      [13,5,8],
      [11,10,14],
      [4,15,3],
      [7,3,15],
      [2,12,4],
      [15,4,12],
      [6,7,10],
      [10,8,6],
      [15,14,7],
      [10,7,14],
      [9,11,13],
      [12,13,14],
      [14,15,12],
      [14,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.519,-1.39],[2.39,2.739]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.95,0.72],[4.14,6.06,0.65],[7.07,8.98,0.65],[9.99,11.91,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.55,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-goudsbloemdwarsstraat-28-amsterdam",
  name: "Tweede Goudsbloemdwarsstraat 28 (Amsterdam)",
  description: "Tweede Goudsbloemdwarsstraat 28 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01223/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002577?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
