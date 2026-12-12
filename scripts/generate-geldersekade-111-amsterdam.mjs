// Geldersekade 111 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182403",
  origin: [121911.69,487362.41],
  groundHeight: 44.766,
  groundSamplePoints: [[-5.905,4.391],[-5.588,5.514],[-6.223,3.269],[-6.915,4.677]],
  groundNapM: 1.776,
  parts: [
  {
    vertices: [
      [-5.242,1.779,-0.55],
      [-3.972,6.269,-0.55],
      [6.37,-2.994,-0.55],
      [5.126,-4.385,-0.55],
      [4.204,-3.557,-0.55],
      [2.545,-5.407,-0.55],
      [3.58,-4.253,-0.55],
      [4.622,-1.428,-0.55],
      [2.78,-3.671,16.408],
      [2.78,-3.671,13.198],
      [4.622,-1.428,13.271],
      [4.622,-1.428,16.393],
      [4.204,-3.557,13.19],
      [5.126,-4.385,13.149],
      [6.37,-2.994,13.193],
      [-5.242,1.779,16.275],
      [2.545,-5.407,16.43],
      [-3.972,6.269,16.226],
      [3.58,-4.253,13.168],
      [3.58,-4.253,16.422],
    ],
    faces: [
      [6,5,0],
      [0,1,7],
      [4,2,3],
      [7,6,0],
      [2,4,7],
      [6,7,4],
      [10,11,8],
      [8,9,10],
      [13,4,3],
      [4,13,12],
      [2,14,13],
      [13,3,2],
      [15,0,5],
      [5,16,15],
      [17,1,0],
      [0,15,17],
      [4,12,18],
      [18,6,4],
      [1,17,10],
      [10,7,1],
      [11,10,17],
      [7,10,14],
      [14,2,7],
      [9,8,19],
      [19,18,9],
      [18,19,16],
      [5,6,18],
      [18,16,5],
      [14,10,12],
      [12,13,14],
      [9,18,12],
      [9,12,10],
      [17,15,11],
      [8,11,15],
      [16,19,8],
      [16,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.971,6.269],[-5.241,1.779]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.59,0.72],[4.78,7.61,0.65],[8.62,11.44,0.65],[12.45,15.28,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.2,
    sill: false,
    ledge: 4.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-111-amsterdam",
  name: "Geldersekade 111",
  description: "De gevel aan de waterzijde is circa 4,67 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03662/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
