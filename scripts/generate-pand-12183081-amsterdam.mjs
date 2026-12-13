// Pand 12183081 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012183081",
  origin: [122189.15,486218.64],
  groundHeight: 43.646,
  groundSamplePoints: [[-0.8,2.708],[1.266,3.317],[-2.866,2.1],[-1.097,3.716]],
  groundNapM: 0.656,
  parts: [
  {
    vertices: [
      [-4.553,0.199,-0.55],
      [3.71,2.633,-0.55],
      [4.536,-0.195,-0.55],
      [-3.729,-2.623,-0.55],
      [-2.763,-2.339,-0.55],
      [-3.094,0.628,-0.55],
      [-3.094,0.628,1.352],
      [-4.553,0.199,2.117],
      [3.71,2.633,2.141],
      [-3.094,0.628,2.579],
      [-2.763,-2.339,2.158],
      [-2.763,-2.339,2.541],
      [4.536,-0.195,2.072],
      [-3.729,-2.623,2.269],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,6],
      [6,5,0],
      [6,9,8],
      [1,5,6],
      [6,8,1],
      [9,6,10],
      [10,11,9],
      [1,8,12],
      [12,2,1],
      [7,0,3],
      [3,13,7],
      [10,3,4],
      [3,10,13],
      [12,4,2],
      [10,12,11],
      [4,12,10],
      [6,7,10],
      [13,10,7],
      [8,9,12],
      [11,12,9],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12183081-amsterdam", "Pand 12183081 (Amsterdam)", "Pand 12183081 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
