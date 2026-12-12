[out:json][timeout:300];
// Historic military works, castles and named bridges. bbox S,W,N,E.
(
  node["historic"~"^(castle|manor|fort|battlefield|memorial)$"](48.88,-1.96,49.84,0.40);
  way["historic"~"^(castle|manor|fort)$"](48.88,-1.96,49.84,0.40);
  nwr["military"~"^(bunker|battery)$"](48.88,-1.96,49.84,0.40);
  nwr["historic"="military"](48.88,-1.96,49.84,0.40);
  way["bridge"="yes"]["name"](48.88,-1.96,49.84,0.40);
);
out center tags;
