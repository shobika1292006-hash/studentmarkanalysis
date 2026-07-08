const { 
  calculateTotal, 
  calculateAverage, 
  assignGrade, 
  validateInput 
} = require('./app');

describe('Student Marks Calculator Logic', () => {
  // Test case 1
  test('calculateTotal should correctly sum an array of marks', () => {
    expect(calculateTotal([80, 90, 100])).toBe(270);
  });

  // Test case 2
  test('calculateTotal should handle 0s correctly', () => {
    expect(calculateTotal([0, 0, 0])).toBe(0);
  });

  // Test case 3
  test('calculateAverage should return correct average', () => {
    expect(calculateAverage([80, 90, 100])).toBe(90);
  });

  // Test case 4
  test('calculateAverage should return 0 if array is empty or falsy', () => {
    expect(calculateAverage([])).toBe(0);
    expect(calculateAverage(null)).toBe(0);
  });

  // Test case 5
  test('assignGrade should assign A for average >= 90', () => {
    expect(assignGrade(95)).toBe('A');
    expect(assignGrade(90)).toBe('A');
  });

  // Test case 6
  test('assignGrade should assign B for average >= 80 and < 90', () => {
    expect(assignGrade(85)).toBe('B');
    expect(assignGrade(80)).toBe('B');
  });

  // Test case 7
  test('assignGrade should assign F for average < 60', () => {
    expect(assignGrade(59)).toBe('F');
    expect(assignGrade(0)).toBe('F');
  });

  // Test case 8
  test('validateInput should return valid result for correct inputs', () => {
    const result = validateInput('John Doe', '80', '90', '100');
    expect(result.isValid).toBe(true);
    expect(result.parsedMarks).toEqual([80, 90, 100]);
  });

  // Test case 9
  test('validateInput should invalidate empty name', () => {
    const result = validateInput('  ', '80', '90', '100');
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Name cannot be empty.');
  });

  // Test case 10
  test('validateInput should invalidate non-numeric marks', () => {
    const result = validateInput('Jane', 'abc', '90', '100');
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Mark 1 must be a valid number.');
  });

  // Test case 11
  test('validateInput should invalidate marks out of 0-100 range', () => {
    const result = validateInput('Jane', '150', '-10', '100');
    expect(result.isValid).toBe(false);
    expect(result.errors).toContain('Mark 1 must be between 0 and 100.');
    expect(result.errors).toContain('Mark 2 must be between 0 and 100.');
  });
});
