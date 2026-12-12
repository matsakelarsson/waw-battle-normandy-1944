[out:json][timeout:300];
// Settlements and churches. bbox S,W,N,E.
(
  node["place"~"^(city|town|village|hamlet)$"](48.88,-1.96,49.84,0.40);
  node["amenity"="place_of_worship"]["religion"="christian"](48.88,-1.96,49.84,0.40);
  way["amenity"="place_of_worship"]["religion"="christian"](48.88,-1.96,49.84,0.40);
);
out center tags;
