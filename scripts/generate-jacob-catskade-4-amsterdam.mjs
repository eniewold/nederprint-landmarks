// Jacob Catskade 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159585",
  origin: [120366.12,488365.04],
  groundHeight: 44.51,
  groundSamplePoints: [[2.731,-7.116],[4.045,-6.61],[1.418,-7.621],[3.108,-8.096]],
  groundNapM: 1.52,
  parts: [
  {
    vertices: [
      [-4.867,4.823,-0.55],
      [0.368,6.893,-0.55],
      [4.873,-4.843,-0.55],
      [-0.382,-6.866,-0.55],
      [-4.402,5.007,-0.55],
      [-2.395,5.801,-0.55],
      [4.479,-3.816,-0.55],
      [0.191,-6.645,-0.55],
      [4.479,-3.816,16.252],
      [0.368,6.893,15.963],
      [-2.395,5.801,17.779],
      [-4.402,5.007,16.3],
      [4.873,-4.843,14.608],
      [1.971,-3.806,17.657],
      [-4.867,4.823,15.074],
      [-0.382,-6.866,13.201],
      [0.191,-6.645,14.704],
      [0.28,-5.445,16.319],
      [0.28,-5.445,16.124],
      [0.334,-5.566,16.122],
      [0.539,-5.345,16.315],
    ],
    faces: [
      [6,5,1],
      [7,6,2],
      [7,3,0],
      [7,5,6],
      [5,7,4],
      [4,7,0],
      [1,9,6],
      [8,6,9],
      [4,11,5],
      [10,5,11],
      [2,6,12],
      [8,12,6],
      [15,0,3],
      [0,15,14],
      [15,3,7],
      [7,16,15],
      [17,18,19],
      [12,7,2],
      [7,12,16],
      [5,10,9],
      [9,1,5],
      [0,14,4],
      [11,4,14],
      [17,20,18],
      [13,8,9],
      [9,10,13],
      [18,11,14],
      [18,15,16],
      [16,19,18],
      [15,18,14],
      [11,18,13],
      [13,10,11],
      [20,13,18],
      [20,17,19],
      [8,16,12],
      [20,8,13],
      [16,20,19],
      [20,16,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.381,-6.867],[4.874,-4.845]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.33,0.72],[4.41,6.31,0.58],[7.21,9.11,0.58],[10.01,11.92,0.58],[12.82,14.72,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.36,
    sill: true,
    ledge: 3.85,
    top: {"center":2.82,"width":4.55,"peak":18.4,"eave":15.21,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-4-amsterdam",
  name: "Jacob Catskade 4",
  description: "De gevel aan de waterzijde is circa 5,63 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/05/02/TMX7316010203-002554/pano_0000_006704/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
