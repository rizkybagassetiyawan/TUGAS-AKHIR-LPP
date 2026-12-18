class Parcel {
  constructor(id, region, weight = 1) {
    this.id = id;
    this.region = region;
    this.weight = weight;
    this.basePoints = 15;
    this.basePenalty = 15;
  }

  getPriorityScore() {
    return 1;
  }

  calculatePoints() {
    return this.basePoints;
  }

  calculatePenalty() {
    return this.basePenalty;
  }
}

module.exports = Parcel;