export class World {
  constructor(options = {}) {
    this.width = options.width ?? 100;
    this.height = options.height ?? 100;
    this.entities = new Map();
  }

  addEntity(entity) {
    if (!entity || !entity.id) {
      throw new TypeError("Entity must have an id");
    }

    if (entity.x < 0 || entity.x >= this.width || entity.y < 0 || entity.y >= this.height) {
      throw new RangeError("Entity is outside the world bounds");
    }

    this.entities.set(entity.id, entity);
    return entity;
  }

  removeEntity(id) {
    return this.entities.delete(id);
  }

  getEntity(id) {
    return this.entities.get(id);
  }

  moveEntity(id, dx, dy) {
    const entity = this.entities.get(id);
    if (!entity) return false;

    const x = Math.max(0, Math.min(this.width - 1, entity.x + dx));
    const y = Math.max(0, Math.min(this.height - 1, entity.y + dy));

    entity.x = x;
    entity.y = y;
    return true;
  }

  getEntitiesInRadius(x, y, radius) {
    const radiusSquared = radius * radius;

    return [...this.entities.values()].filter((entity) => {
      const dx = entity.x - x;
      const dy = entity.y - y;
      return dx * dx + dy * dy <= radiusSquared;
    });
  }

  tick(deltaTime = 1 / 60) {
    for (const entity of this.entities.values()) {
      if (typeof entity.update === "function") {
        entity.update(deltaTime, this);
      }
    }
  }
}

export default World;
