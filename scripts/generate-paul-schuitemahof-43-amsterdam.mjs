// Paul Schuitemahof 43 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012145963",
  origin: [128478.39,485566.07],
  groundHeight: 43.658,
  groundSamplePoints: [[5.155,-0.937],[5.944,-1.629]],
  groundNapM: 0.668,
  parts: [
  {
    vertices: [
      [1.214,6.121,-0.55],
      [5.921,1.979,-0.55],
      [-1.203,-6.138,-0.55],
      [-1.527,-5.837,-0.55],
      [-5.912,-1.994,-0.55],
      [-3.75,0.469,-0.55],
      [2.39,-2.044,-0.55],
      [1.214,6.121,12.735],
      [-3.75,0.469,9.659],
      [-3.75,0.469,12.651],
      [2.39,-2.044,9.804],
      [2.39,-2.044,12.653],
      [5.921,1.979,12.713],
      [-5.912,-1.994,9.78],
      [-1.527,-5.837,9.988],
      [-1.203,-6.138,10.004],
    ],
    faces: [
      [6,0,1],
      [6,2,3],
      [3,4,5],
      [0,6,5],
      [6,3,5],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [9,8,10],
      [10,11,9],
      [0,7,12],
      [12,1,0],
      [1,12,10],
      [10,6,1],
      [11,10,12],
      [8,5,4],
      [4,13,8],
      [14,3,2],
      [2,15,14],
      [13,4,3],
      [3,14,13],
      [6,10,2],
      [15,2,10],
      [7,9,11],
      [11,12,7],
      [8,13,14],
      [15,10,14],
      [8,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.921,1.983],[1.213,6.125]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.99,0.72],[4.18,6.12,0.65],[7.13,9.08,0.65],[10.09,12.03,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.67,
    sill: false,
    ledge: 3.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "paul-schuitemahof-43-amsterdam",
  name: "Paul Schuitemahof 43",
  description: "De gevel aan de waterzijde is circa 6,27 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000576/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
