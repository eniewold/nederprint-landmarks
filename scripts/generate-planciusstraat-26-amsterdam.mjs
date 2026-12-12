// Planciusstraat 26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177062",
  origin: [120705.07,488739.43],
  groundHeight: 44.047,
  groundSamplePoints: [[-7.812,3.943],[-8.598,2.085],[-7.027,5.801],[-8.78,4.352]],
  groundNapM: 1.057,
  extra: "Voor ontbrekende dakdelen is de BAG-omtrek aangevuld met een prisma per uitbouw op de lokale mediane AHN-hoogte.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-8.140000343322754,-0.29899999499320984,-0.550000011920929],
      [-8.140000343322754,-0.29899999499320984,4.150000095367432],
      [-3.2079999446868896,-2.384999990463257,-0.550000011920929],
      [-2.815000057220459,-2.559999942779541,-0.550000011920929],
      [-2.813805103302002,-2.5570144653320312,-0.550000011920929],
      [-3.2079999446868896,-2.384999990463257,4.150000095367432],
      [-2.815000057220459,-2.559999942779541,4.150000095367432],
      [-2.813805103302002,-2.5570144653320312,4.150000095367432],
      [-3.2079999446868896,-2.384999990463257,17.759000778198242],
      [-4.998000144958496,7.133999824523926,-0.550000011920929],
      [-4.998000144958496,7.133999824523926,4.150000095367432],
      [-0.5080986618995667,4.360255241394043,-0.550000011920929],
      [-0.5080986618995667,4.360255241394043,4.150000095367432],
      [-0.5070000290870667,4.36299991607666,17.67099952697754],
      [6.244999885559082,-6.510000228881836,-0.550000011920929],
      [8.430999755859375,-1.1579999923706055,-0.550000011920929],
      [6.244999885559082,-6.510000228881836,18.148000717163086],
      [8.430999755859375,-1.1579999923706055,18.07900047302246],
    ],
    faces: [
      [8,7,14],
      [8,5,7],
      [8,13,5],
      [13,12,5],
      [14,7,4],
      [15,14,4],
      [2,15,4],
      [15,2,11],
      [14,15,17],
      [8,14,16],
      [8,16,17],
      [8,17,13],
      [14,17,16],
      [11,12,15],
      [12,13,15],
      [13,17,15],
      [0,3,1],
      [0,2,3],
      [1,3,6],
      [1,6,5],
      [3,2,4],
      [3,4,6],
      [6,4,7],
      [6,7,5],
      [0,1,10],
      [1,5,10],
      [0,10,9],
      [0,9,11],
      [0,11,2],
      [10,5,12],
      [9,12,11],
      [9,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.998,7.134],[-8.14,-0.299]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.47,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.11,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "planciusstraat-26-amsterdam",
  name: "Planciusstraat 26",
  description: "De gevel aan de waterzijde is circa 8,07 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001951/pano_0000_000250/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
