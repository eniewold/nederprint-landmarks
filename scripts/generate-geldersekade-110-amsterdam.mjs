// Geldersekade 110 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182399",
  origin: [121858.94,487409.46],
  groundHeight: 44.547,
  groundSamplePoints: [[5.017,-2.119],[4.699,-3.299],[5.335,-0.938],[6.03,-2.392]],
  groundNapM: 1.557,
  parts: [
  {
    vertices: [
      [3.077,-4.125,-0.55],
      [-4.521,-0.422,-0.55],
      [-2.945,4.055,-0.55],
      [4.348,0.597,-0.55],
      [4.348,0.512,-0.55],
      [3.725,-1.76,-0.55],
      [-3.801,1.623,-0.55],
      [4.348,0.597,7.086],
      [-2.945,4.055,7.032],
      [-3.801,1.623,11.05],
      [-4.521,-0.422,7.13],
      [-3.801,1.623,11.304],
      [3.077,-4.125,6.662],
      [3.061,-1.447,11.08],
      [3.725,-1.76,11.058],
      [3.725,-1.76,11.08],
      [4.348,0.512,7.214],
    ],
    faces: [
      [6,3,4],
      [5,0,1],
      [3,6,2],
      [6,5,1],
      [5,6,4],
      [2,8,3],
      [7,3,8],
      [10,6,1],
      [6,10,9],
      [8,2,6],
      [9,11,8],
      [8,6,9],
      [12,1,0],
      [1,12,10],
      [11,9,13],
      [14,15,13],
      [3,7,4],
      [16,4,7],
      [4,16,5],
      [14,5,16],
      [15,14,16],
      [5,14,12],
      [12,0,5],
      [8,11,13],
      [16,7,8],
      [13,15,16],
      [16,8,13],
      [12,14,13],
      [12,9,10],
      [9,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.077,-4.129],[4.349,0.594]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.32,0.72],[5.4,7.41,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.05,
    sill: true,
    ledge: 4.84,
    top: {"center":2.45,"width":3.81,"peak":10.91,"eave":7.9,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-110-amsterdam",
  name: "Geldersekade 110",
  description: "De gevel aan de waterzijde is circa 4,89 m breed met tuitgevel. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track19_Sphere_00512/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
