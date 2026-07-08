// Business Logic Functions

/**
 * Calculates the total of an array of marks
 * @param {number[]} marks 
 * @returns {number}
 */
function calculateTotal(marks) {
  return marks.reduce((sum, mark) => sum + mark, 0);
}

/**
 * Calculates the average of an array of marks
 * @param {number[]} marks 
 * @returns {number}
 */
function calculateAverage(marks) {
  if (!marks || marks.length === 0) return 0;
  return calculateTotal(marks) / marks.length;
}

/**
 * Assigns a grade based on average marks
 * @param {number} average 
 * @returns {string}
 */
function assignGrade(average) {
  if (average >= 90) return 'A';
  if (average >= 80) return 'B';
  if (average >= 70) return 'C';
  if (average >= 60) return 'D';
  return 'F';
}

/**
 * Validates the input values
 * @param {string} name 
 * @param {string|number} m1 
 * @param {string|number} m2 
 * @param {string|number} m3 
 * @returns {Object} validation result object {isValid, errors, parsedMarks}
 */
function validateInput(name, m1, m2, m3) {
  const errors = [];
  
  if (!name || String(name).trim() === '') {
    errors.push('Name cannot be empty.');
  }
  
  const marks = [m1, m2, m3];
  const parsedMarks = [];
  
  for (let i = 0; i < marks.length; i++) {
    const markVal = marks[i];
    if (markVal === undefined || markVal === null || String(markVal).trim() === '') {
        errors.push(`Mark ${i + 1} cannot be empty.`);
        continue;
    }
    const num = Number(markVal);
    if (isNaN(num)) {
      errors.push(`Mark ${i + 1} must be a valid number.`);
    } else if (num < 0 || num > 100) {
      errors.push(`Mark ${i + 1} must be between 0 and 100.`);
    } else {
      parsedMarks.push(num);
    }
  }

  if (errors.length > 0) {
    return { isValid: false, errors };
  }
  
  return { isValid: true, parsedMarks };
}

// Export functions for testing
// We use a check to prevent errors in the browser where module is not defined
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    calculateTotal,
    calculateAverage,
    assignGrade,
    validateInput
  };
}

// UI Logic (Only execute in browser environment)
if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('student-form');
    const errorContainer = document.getElementById('error-container');
    const resultContainer = document.getElementById('result-container');
    
    form.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevent page reload
      
      // Clear previous messages and results
      errorContainer.innerHTML = '';
      resultContainer.style.display = 'none';
      
      // Retrieve input values
      const name = document.getElementById('student-name').value;
      const m1 = document.getElementById('mark1').value;
      const m2 = document.getElementById('mark2').value;
      const m3 = document.getElementById('mark3').value;
      
      // Validate inputs
      const validation = validateInput(name, m1, m2, m3);
      
      if (!validation.isValid) {
        // Display validation errors
        errorContainer.innerHTML = validation.errors.map(err => `<p class="error-msg">${err}</p>`).join('');
        return;
      }
      
      // Process valid data
      const marks = validation.parsedMarks;
      const total = calculateTotal(marks);
      const average = calculateAverage(marks);
      const grade = assignGrade(average);
      
      // Update UI with results
      document.getElementById('res-name').textContent = name;
      document.getElementById('res-total').textContent = total;
      document.getElementById('res-average').textContent = average.toFixed(2);
      document.getElementById('res-grade').textContent = grade;
      
      // Show results section
      resultContainer.style.display = 'block';
    });
  });
}
