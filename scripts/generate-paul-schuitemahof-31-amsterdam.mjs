// Paul Schuitemahof 31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012086907",
  origin: [128445.36,485595.09],
  groundHeight: 43.165,
  groundSamplePoints: [[5.054,-0.848],[-1.485,4.894]],
  groundNapM: 0.175,
  parts: [
  {
    vertices: [
      [1.313,6.023,-0.55],
      [5.826,2.068,-0.55],
      [-1.316,-6.041,-0.55],
      [-5.824,-2.075,-0.55],
      [0.524,-3.952,-0.55],
      [4.011,3.659,-0.55],
      [4.079,0.085,-0.55],
      [4.011,3.659,12.315],
      [4.011,3.659,10.208],
      [2.28,1.607,10.222],
      [2.28,1.607,12.255],
      [4.079,0.085,13.133],
      [4.079,0.085,12.152],
      [2.28,1.607,13.18],
      [1.313,6.023,10.266],
      [-5.824,-2.075,10.326],
      [5.826,2.068,12.209],
      [-1.316,-6.041,10.229],
      [-0.629,-1.842,10.246],
      [-0.629,-1.842,13.264],
      [0.524,-3.952,13.236],
      [0.524,-3.952,10.214],
    ],
    faces: [
      [4,2,3],
      [6,0,5],
      [5,1,6],
      [0,4,3],
      [4,0,6],
      [10,8,9],
      [8,10,7],
      [10,13,11],
      [11,12,10],
      [0,14,8],
      [8,5,0],
      [14,0,3],
      [3,15,14],
      [8,7,16],
      [1,5,8],
      [8,16,1],
      [17,3,2],
      [3,17,15],
      [10,9,18],
      [10,19,13],
      [19,10,18],
      [1,16,12],
      [12,6,1],
      [12,11,20],
      [4,6,21],
      [12,20,21],
      [12,21,6],
      [20,18,21],
      [18,20,19],
      [4,21,2],
      [17,2,21],
      [7,10,12],
      [12,16,7],
      [11,13,19],
      [19,20,11],
      [8,14,9],
      [17,21,18],
      [9,14,18],
      [15,17,18],
      [15,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.826,2.072],[1.312,6.026]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.48,0.65],[7.49,9.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.22,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-31-amsterdam",
  name: "Paul Schuitemahof 31",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000571/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
