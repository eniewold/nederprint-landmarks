// Lange Leidsedwarsstraat 150 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172317",
  origin: [120825.25,486267.88],
  groundHeight: 44.224,
  groundSamplePoints: [[5.946,5.524],[6.664,4.715],[5.229,6.333],[5.161,4.828]],
  groundNapM: 1.234,
  parts: [
  {
    vertices: [
      [2.715,5.543,-0.55],
      [5.585,2.307,-0.55],
      [-1.042,-3.611,-0.55],
      [-4.059,-0.508,-0.55],
      [-2.475,-2.138,-0.55],
      [4.159,3.916,-0.55],
      [4.159,3.916,11.309],
      [2.715,5.543,8.036],
      [5.585,2.307,7.976],
      [-4.059,-0.508,7.88],
      [-1.042,-3.611,8.11],
      [-2.475,-2.138,11.296],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [3,9,0],
      [7,0,9],
      [8,2,1],
      [2,8,10],
      [9,3,4],
      [4,11,9],
      [10,4,2],
      [4,10,11],
      [6,7,11],
      [9,11,7],
      [6,10,8],
      [10,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.585,2.314],[2.716,5.55]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.68,0.72],[5.76,8.13,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.77,
    sill: true,
    ledge: 5.2,
    top: {"center":2.16,"width":3.24,"peak":11.27,"eave":8.62,"form":"tuit","depth":0.17},
  },
  {
    line: [[2.715,5.543],[-4.059,-0.508]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,4.63,0.542],[5.71,8.02,0.542]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-150-amsterdam",
  name: "Lange Leidsedwarsstraat 150 (Amsterdam)",
  description: "Lange Leidsedwarsstraat 150 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004170?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
