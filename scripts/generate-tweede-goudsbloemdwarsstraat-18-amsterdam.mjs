// Tweede Goudsbloemdwarsstraat 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172491",
  origin: [120736.4,488200.35],
  groundHeight: 43.508,
  groundSamplePoints: [[-0.962,4.041],[-2.903,3.584],[0.98,4.497],[-1.202,5.063]],
  groundNapM: 0.518,
  parts: [
  {
    vertices: [
      [3.241,3.609,-0.55],
      [4.571,-1.795,-0.55],
      [-3.3,-3.599,-0.55],
      [-4.535,1.826,-0.55],
      [3.829,1.218,-0.55],
      [-3.975,-0.634,-0.55],
      [2.849,3.561,-0.55],
      [-3.3,-3.599,11.571],
      [4.571,-1.795,11.475],
      [-3.975,-0.634,16.062],
      [3.829,1.218,16.057],
      [-4.535,1.826,12.132],
      [2.849,3.561,12.153],
      [3.241,3.609,12.221],
    ],
    faces: [
      [4,1,2],
      [6,5,3],
      [4,6,0],
      [5,4,2],
      [6,4,5],
      [8,2,1],
      [2,8,7],
      [7,5,2],
      [5,7,9],
      [4,10,8],
      [8,1,4],
      [11,3,5],
      [5,9,11],
      [3,11,6],
      [12,6,11],
      [0,13,4],
      [10,4,13],
      [6,12,0],
      [13,0,12],
      [7,10,9],
      [10,7,8],
      [9,10,12],
      [12,11,9],
      [13,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.57,-1.806],[3.23,3.639]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.79,0.602],[4.87,6.84,0.58],[7.18,9.16,0.58],[10.4,12.38,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.94,
    sill: true,
    ledge: 4.03,
    top: {"center":2.8,"width":4.53,"peak":15.67,"eave":12.79,"form":"tuit","depth":0.17},
  },
  {
    line: [[3.23,3.639],[-4.536,1.814]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.51,0.603],[4.59,6.56,0.58],[7.46,9.43,0.58],[10.33,12.3,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-goudsbloemdwarsstraat-18-amsterdam",
  name: "Tweede Goudsbloemdwarsstraat 18 (Amsterdam)",
  description: "Tweede Goudsbloemdwarsstraat 18 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01218/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002577?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
