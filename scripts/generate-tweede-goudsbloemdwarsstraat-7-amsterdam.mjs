// Tweede Goudsbloemdwarsstraat 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172471",
  origin: [120744.62,488231.18],
  groundHeight: 43.559,
  groundSamplePoints: [[6.028,1.414],[6.336,0.099],[5.72,2.729],[7.051,1.653]],
  groundNapM: 0.569,
  parts: [
  {
    vertices: [
      [5.33,-1.513,-0.55],
      [-4.07,-3.718,-0.55],
      [-5.37,1.506,-0.55],
      [4.098,3.748,-0.55],
      [4.672,1.297,-0.55],
      [-4.738,-1.034,-0.55],
      [-4.738,-1.034,11.047],
      [-4.07,-3.718,6.536],
      [-5.37,1.506,6.744],
      [4.098,3.748,6.916],
      [4.672,1.297,11.053],
      [5.33,-1.513,6.347],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [4,2,3],
      [2,4,5],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [10,4,9],
      [11,1,0],
      [1,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,9],
      [10,9,6],
      [7,10,6],
      [10,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.371,1.494],[-4.07,-3.73]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.51,0.583],[4.7,6.93,0.583]],
    depth: 0.41,
    arch: 0,
    crown: 7.57,
    sill: false,
    ledge: 4.03,
    top: {"center":2.69,"width":4.3,"peak":12.54,"eave":7.42,"form":"hals","depth":0.17},
  },
  {
    line: [[5.33,-1.524],[4.098,3.736]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.59,0.584],[4.78,7.1,0.584]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-goudsbloemdwarsstraat-7-amsterdam",
  name: "Tweede Goudsbloemdwarsstraat 7 (Amsterdam)",
  description: "Tweede Goudsbloemdwarsstraat 7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01212/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002577?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
