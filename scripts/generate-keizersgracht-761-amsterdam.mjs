// Keizersgracht 761 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182816",
  origin: [121856.08,486405.18],
  groundHeight: 43.794,
  groundSamplePoints: [[2.049,-6.72],[1.055,-7.01],[2.343,-7.728],[3.337,-7.437]],
  groundNapM: 0.804,
  parts: [
  {
    vertices: [
      [3.658,-4.854,-0.55],
      [-0.318,-6.016,-0.55],
      [-3.607,4.845,-0.55],
      [0.223,6.085,-0.55],
      [-1.409,5.557,-0.55],
      [1.95,-5.354,-0.55],
      [0.223,6.085,12.698],
      [-1.409,5.557,15.537],
      [-3.607,4.845,11.855],
      [-0.318,-6.016,11.634],
      [1.95,-5.354,15.397],
      [3.658,-4.854,12.45],
    ],
    faces: [
      [5,3,0],
      [2,5,1],
      [5,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [9,2,1],
      [2,9,8],
      [9,1,5],
      [5,10,9],
      [3,6,11],
      [11,0,3],
      [11,5,0],
      [5,11,10],
      [2,8,4],
      [7,4,8],
      [6,7,11],
      [10,11,7],
      [10,8,9],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.318,-6.005],[3.658,-4.843]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.55,0.72],[4.63,6.62,0.58],[7.52,9.52,0.58],[10.42,12.42,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.06,
    sill: true,
    ledge: 4.07,
    top: {"center":2.07,"width":3.06,"peak":18.89,"eave":12.91,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-761-amsterdam",
  name: "Keizersgracht 761",
  description: "De gevel aan de waterzijde is circa 4,14 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00975/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
