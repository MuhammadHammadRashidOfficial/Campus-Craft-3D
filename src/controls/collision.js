function canMoveTo(position) {
  // Collision boundaries for buildings
  const buildingColliders = [
    { x: 0, z: -45, width: 65, depth: 24 },
    { x: -55, z: 5, width: 38, depth: 20 },
    { x: 52, z: 5, width: 35, depth: 20 },

    // Central University Library
    { x: 55, z: -45, width: 34, depth: 25 },

    // University Cafe
    { x: -55, z: -45, width: 26, depth: 19 }
  ];

  const playerRadius = 1.2;

  // Prevent walking through buildings
  for (const building of buildingColliders) {
    const minX = building.x - building.width / 2 - playerRadius;
    const maxX = building.x + building.width / 2 + playerRadius;
    const minZ = building.z - building.depth / 2 - playerRadius;
    const maxZ = building.z + building.depth / 2 + playerRadius;

    const insideBuilding =
      position.x > minX &&
      position.x < maxX &&
      position.z > minZ &&
      position.z < maxZ;

    if (insideBuilding) return false;
  }

  // Prevent walking through north and south walls
  const boundary = 100;
  const gateHalfWidth = 10 - playerRadius;

  const nearNorthSouthWall =
    Math.abs(Math.abs(position.z) - boundary) <
    1 + playerRadius;

  if (
    nearNorthSouthWall &&
    Math.abs(position.x) > gateHalfWidth
  ) {
    return false;
  }

  // Prevent walking through east and west walls
  const nearEastWestWall =
    Math.abs(Math.abs(position.x) - boundary) <
    1 + playerRadius;

  if (
    nearEastWestWall &&
    Math.abs(position.z) > gateHalfWidth
  ) {
    return false;
  }

  return true;
}

export { canMoveTo };
