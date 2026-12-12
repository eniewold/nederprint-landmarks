// Jacob Catskade 28 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164426",
  origin: [120302.2,488340.55],
  groundHeight: 43.714,
  groundSamplePoints: [[2.767,-7.209],[1.603,-7.657],[3.932,-6.761],[3.144,-8.189]],
  groundNapM: 0.724,
  parts: [
  {
    vertices: [
      [-4.612,5.051,-0.55],
      [0.045,6.842,-0.55],
      [4.611,-5.052,-0.55],
      [-0.047,-6.845,-0.55],
      [4.198,-3.976,-0.55],
      [-0.469,-5.742,-0.55],
      [0.045,6.842,14.374],
      [-4.612,5.051,14.389],
      [-0.469,-5.742,14.958],
      [-0.047,-6.845,12.44],
      [4.611,-5.052,12.487],
      [4.198,-3.976,14.945],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [9,3,2],
      [2,10,9],
      [4,11,10],
      [10,2,4],
      [1,6,4],
      [11,4,6],
      [11,8,9],
      [9,10,11],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.046,-6.845],[4.611,-5.053]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.64,3.8,0.72],[4.5,6.6,0.58],[7.5,9.61,0.58],[10.51,12.62,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.54,
    sill: true,
    ledge: 4.22,
    top: {"center":2.49,"width":3.91,"peak":15.93,"eave":13.39,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-28-amsterdam",
  name: "Jacob Catskade 28",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02091/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
