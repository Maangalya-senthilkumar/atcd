/**
 * Label Manager - Generates and tracks unique labels for control flow
 * Innovation: Tracks label usage frequency
 */
class LabelManager {
  constructor() {
    this.labelCounter = 0;
    this.labelUsageFrequency = {}; // Track how many times each label is used
    this.generatedLabels = [];
    this.labelMap = {}; // Map label names to actual generated labels
  }

  /**
   * Generate a new unique label
   */
  generateLabel(prefix = 'L') {
    this.labelCounter++;
    const newLabel = `${prefix}${this.labelCounter}`;
    this.generatedLabels.push(newLabel);
    this.labelUsageFrequency[newLabel] = 0;
    return newLabel;
  }

  /**
   * Generate multiple labels at once
   */
  generateLabels(count, prefix = 'L') {
    const labels = [];
    for (let i = 0; i < count; i++) {
      labels.push(this.generateLabel(prefix));
    }
    return labels;
  }

  /**
   * Use a label (increment its usage frequency)
   */
  useLabel(label) {
    if (this.labelUsageFrequency.hasOwnProperty(label)) {
      this.labelUsageFrequency[label]++;
    }
  }

  /**
   * Get label usage statistics
   */
  getLabelUsageStats() {
    return Object.entries(this.labelUsageFrequency)
      .map(([label, frequency]) => ({
        label,
        frequency,
        percentage: ((frequency / Math.max(...Object.values(this.labelUsageFrequency), 1)) * 100).toFixed(2)
      }))
      .sort((a, b) => b.frequency - a.frequency);
  }

  /**
   * Reset the label manager
   */
  reset() {
    this.labelCounter = 0;
    this.labelUsageFrequency = {};
    this.generatedLabels = [];
    this.labelMap = {};
  }

  /**
   * Get all generated labels
   */
  getAllLabels() {
    return this.generatedLabels;
  }

  /**
   * Check if label exists
   */
  labelExists(label) {
    return this.generatedLabels.includes(label);
  }
}

module.exports = LabelManager;
