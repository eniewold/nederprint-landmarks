// Prinseneiland 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100091998",
  origin: [121007.65,488691.06],
  groundHeight: 44.506,
  groundSamplePoints: [[3.095,-0.239],[3.028,-1.084],[3.163,0.607],[4.142,-0.322]],
  groundNapM: 1.516,
  parts: [
  {
    vertices: [
      [1.616,-1.819,-0.55],
      [-1.873,-1.553,-0.55],
      [-1.606,1.835,-0.55],
      [1.884,1.561,-0.55],
      [1.616,-1.819,2.875],
      [1.884,1.561,2.853],
      [-1.606,1.835,2.846],
      [-1.873,-1.553,2.868],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,3],
      [5,3,6],
      [6,2,1],
      [1,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.615,-1.822],[1.884,1.559]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.18,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-44-amsterdam",
  name: "Prinseneiland 44",
  description: "De gevel aan de waterzijde is circa 3,39 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000204/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
