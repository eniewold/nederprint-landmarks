// Jacob Catskade 2 · pand 167032 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167032",
  origin: [120371.21,488366.88],
  groundHeight: 44.592,
  groundSamplePoints: [[2.838,-6.956],[1.554,-7.45],[4.123,-6.461],[3.216,-7.936]],
  groundNapM: 1.602,
  parts: [
  {
    vertices: [
      [4.923,-4.706,-0.55],
      [-0.217,-6.683,-0.55],
      [-4.722,5.052,-0.55],
      [-0.209,6.839,-0.55],
      [4.379,-3.482,-0.55],
      [-0.607,-5.666,-0.55],
      [-2.719,5.845,-0.55],
      [-0.607,-5.666,16.144],
      [-0.217,-6.683,14.505],
      [-0.209,6.839,16.335],
      [-2.719,5.845,17.703],
      [4.923,-4.706,14.497],
      [-4.722,5.052,16.588],
      [4.379,-3.482,16.506],
      [4.379,-3.482,16.285],
      [3.628,-3.655,16.669],
      [1.63,-3.751,17.617],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,6],
      [4,6,3],
      [4,5,6],
      [8,5,1],
      [5,8,7],
      [6,10,9],
      [9,3,6],
      [11,1,0],
      [1,11,8],
      [2,12,6],
      [10,6,12],
      [7,2,5],
      [2,7,12],
      [14,15,13],
      [3,9,14],
      [14,4,3],
      [14,13,11],
      [0,4,11],
      [14,11,4],
      [10,12,16],
      [7,16,12],
      [16,15,9],
      [9,10,16],
      [14,9,15],
      [11,13,15],
      [8,16,7],
      [15,8,11],
      [16,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.216,-6.685],[4.923,-4.707]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.48,0.72],[5.56,8.07,0.58],[8.97,11.48,0.58],[12.38,14.89,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.25,
    sill: true,
    ledge: 4.72,
    top: {"center":2.75,"width":4.43,"peak":18.3,"eave":15.1,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-2-12167032-amsterdam",
  name: "Jacob Catskade 2 · pand 167032",
  description: "De gevel aan de waterzijde is circa 5,51 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/05/02/TMX7316010203-002554/pano_0000_006705/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
