// Bloemstraat 84 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170217",
  origin: [120494.17,487479.9],
  groundHeight: 43.353,
  groundSamplePoints: [[4.37,-11.095],[2.998,-11.583],[5.743,-10.606],[4.722,-12.084]],
  groundNapM: 0.363,
  parts: [
  {
    vertices: [
      [1.177,-10.81,-0.55],
      [1.047,0.932,-0.55],
      [2.674,1.692,-0.55],
      [6.665,-8.855,-0.55],
      [-3.051,-0.34,-0.55],
      [0.03,0.623,-0.55],
      [3.884,-9.845,-0.55],
      [0.03,0.623,15.043],
      [-3.051,-0.34,9.892],
      [1.177,-10.81,10.402],
      [3.884,-9.845,14.995],
      [6.665,-8.855,10.261],
      [2.674,1.692,10.472],
      [1.047,0.932,13.34],
    ],
    faces: [
      [0,4,5],
      [1,2,3],
      [6,0,5],
      [6,1,3],
      [1,6,5],
      [4,8,5],
      [7,5,8],
      [9,0,6],
      [6,10,9],
      [8,4,0],
      [0,9,8],
      [2,12,11],
      [11,3,2],
      [11,6,3],
      [6,11,10],
      [1,13,12],
      [12,2,1],
      [5,7,13],
      [13,1,5],
      [11,12,13],
      [7,10,11],
      [11,13,7],
      [10,7,8],
      [8,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.173,-10.8],[6.662,-8.846]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.8,0.62],[4.57,6.99,0.62],[7.86,10.28,0.62]],
    depth: 0.41,
    arch: 0,
    crown: 11.2,
    sill: false,
    ledge: 4.04,
    top: {"center":2.91,"width":4.75,"peak":16.38,"eave":11.05,"form":"tuit","depth":0.17},
  },
  {
    line: [[-3.051,-0.34],[1.177,-10.81]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.38,0.549],[4.57,6.85,0.549],[7.86,10.15,0.549]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemstraat-84-amsterdam",
  name: "Bloemstraat 84 (Amsterdam)",
  description: "Bloemstraat 84 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00879/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002959?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
