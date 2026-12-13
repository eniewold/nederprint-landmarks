// Pand 12570489 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012570489",
  origin: [122467.8,486017.61],
  groundHeight: 43.975,
  groundSamplePoints: [[-2.234,-0.741],[-2.474,-0.018],[-1.994,-1.463],[-3.231,-1.072]],
  groundNapM: 0.985,
  parts: [
  {
    vertices: [
      [-0.477,-1.756,-0.55],
      [-1.436,1.134,-0.55],
      [0.463,1.763,-0.55],
      [1.422,-1.127,-0.55],
      [-0.477,-1.756,2.441],
      [1.422,-1.127,2.415],
      [0.463,1.763,2.344],
      [-1.436,1.134,2.37],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,0,3],
      [0,5,4],
      [2,6,3],
      [5,3,6],
      [1,7,6],
      [6,2,1],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12570489-amsterdam", "Pand 12570489 (Amsterdam)", "Pand 12570489 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
