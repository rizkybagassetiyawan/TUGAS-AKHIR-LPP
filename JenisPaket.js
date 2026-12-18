const Parcel = require('./Paket');

class SLAParcel extends Parcel {
  constructor(id, region, deadlineHours = 6) {
    super(id, region, 1);
    this.deadlineHours = deadlineHours;
  }

  getPriorityScore() {
    return 3;
  }

  calculatePoints() {
    return 25;
  }

  calculatePenalty() {
    return 20;
  }
}

class FragileParcel extends Parcel {
  constructor(id, region, isGlass = true) {
    super(id, region, 1);
    this.isGlass = isGlass;
  }

  getPriorityScore() {
    return 4;
  }

  calculatePoints() {
    return 35;
  }

  calculatePenalty() {
    return 40;
  }
}

class JumboParcel extends Parcel {
  constructor(id, region, weight = 10) {
    super(id, region, weight);
  }

  getPriorityScore() {
    return 2;
  }

  calculatePoints() {
    return 20;
  }
}

module.exports = { SLAParcel, FragileParcel, JumboParcel };
