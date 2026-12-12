// Vierwindendwarsstraat 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171272",
  origin: [120954.34,488935.01],
  groundHeight: 43.877,
  groundSamplePoints: [[0.54,-7.255],[2.583,-7.096],[-1.503,-7.415],[0.622,-8.302]],
  groundNapM: 0.887,
  parts: [
  {
    vertices: [
      [-4.443,5.677,-0.55],
      [3.598,6.213,-0.55],
      [4.519,-5.586,-0.55],
      [-3.652,-6.226,-0.55],
      [1.365,6.064,-0.55],
      [4.484,-5.136,-0.55],
      [-3.538,-6.217,-0.55],
      [-2.253,5.823,-0.55],
      [3.598,6.213,9.165],
      [1.365,6.064,12.797],
      [-3.652,-6.226,8.975],
      [-3.538,-6.217,9.165],
      [4.519,-5.586,8.988],
      [-4.443,5.677,9.094],
      [-2.253,5.823,12.753],
      [4.484,-5.136,9.727],
      [4.484,-5.136,9.255],
      [3.8,-4.833,10.321],
      [-1.565,-3.845,12.73],
      [2.169,-3.474,12.777],
    ],
    faces: [
      [4,1,5],
      [5,2,6],
      [6,3,0],
      [5,7,4],
      [7,5,6],
      [7,6,0],
      [4,9,8],
      [8,1,4],
      [10,3,6],
      [6,11,10],
      [12,6,2],
      [6,12,11],
      [10,0,3],
      [0,10,13],
      [0,13,7],
      [14,7,13],
      [7,14,4],
      [9,4,14],
      [16,17,15],
      [16,15,12],
      [2,5,12],
      [16,12,5],
      [1,8,5],
      [16,5,8],
      [18,13,10],
      [10,11,18],
      [13,18,14],
      [18,19,14],
      [9,14,19],
      [12,15,17],
      [17,19,18],
      [17,11,12],
      [11,17,18],
      [19,17,8],
      [8,9,19],
      [16,8,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.651,-6.229],[4.52,-5.59]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.52,0.72],[4.6,6.44,0.58],[7.34,9.19,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.83,
    sill: true,
    ledge: 4.04,
    top: {"center":4.1,"width":7.12,"peak":15.19,"eave":9.68,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "vierwindendwarsstraat-1-amsterdam",
  name: "Vierwindendwarsstraat 1",
  description: "De gevel aan de waterzijde is circa 8,2 m breed met tuitgevel. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000259/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
