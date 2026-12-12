// Prinseneiland 14 · pand 176985 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176985",
  origin: [120993.05,488868.96],
  groundHeight: 43.893,
  groundSamplePoints: [[-0.75,9.345],[-2.937,9.16],[1.438,9.53],[-0.838,10.391]],
  groundNapM: 0.903,
  parts: [
  {
    vertices: [
      [-5.011,7.632,-0.55],
      [3.739,8.372,-0.55],
      [5.12,-7.558,-0.55],
      [-3.861,-8.317,-0.55],
      [-0.681,7.998,-0.55],
      [0.552,-7.944,-0.55],
      [3.739,8.372,9.655],
      [-0.681,7.998,12.88],
      [5.12,-7.558,9.495],
      [-5.011,7.632,9.713],
      [-3.861,-8.317,9.601],
      [0.552,-7.944,12.828],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,9,4],
      [7,4,9],
      [10,0,3],
      [0,10,9],
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [7,9,11],
      [10,11,9],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.739,8.369],[-5.011,7.63]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.22,0.72],[4.41,6.53,0.65],[7.54,9.65,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.29,
    sill: false,
    ledge: 3.74,
    top: {"center":4.39,"width":7.7,"peak":15.66,"eave":10.14,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-14-12176985-amsterdam",
  name: "Prinseneiland 14 · pand 176985",
  description: "De gevel aan de waterzijde is circa 8,78 m breed met tuitgevel. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000178/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
