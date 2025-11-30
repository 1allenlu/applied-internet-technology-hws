import { writeFileSync } from 'fs';
import { dirname } from 'path';
import { mkdirSync } from 'fs';

/**
 * Custom Vitest reporter for Gradescope autograder
 * Outputs test results in Gradescope JSON format
 */
export default class GradescopeReporter {
  ctx;
  results = {
    score: 0,
    max_score: 0,
    output: '',
    tests: []
  };

  onInit(ctx) {
    this.ctx = ctx;
  }

  onFinished(files, errors) {
    // Process all test files
    files?.forEach(file => {
      file.tasks?.forEach(suite => {
        this.processSuite(suite);
      });
    });

    // Calculate total score
    this.results.score = this.results.tests
      .filter(t => t.status === 'passed')
      .reduce((sum, t) => sum + t.score, 0);
    
    this.results.max_score = this.results.tests
      .reduce((sum, t) => sum + t.max_score, 0);

    // Add summary output
    const passed = this.results.tests.filter(t => t.status === 'passed').length;
    const failed = this.results.tests.filter(t => t.status === 'failed').length;
    this.results.output = `Tests: ${passed} passed, ${failed} failed, ${this.results.tests.length} total\nScore: ${this.results.score}/${this.results.max_score}`;

    // Write to Gradescope results location
    const outputPath = process.env.GRADESCOPE_OUTPUT || '/autograder/results/results.json';
    
    try {
      // Ensure directory exists
      const dir = dirname(outputPath);
      mkdirSync(dir, { recursive: true });
      
      // Write results
      writeFileSync(outputPath, JSON.stringify(this.results, null, 2));
      console.log(`\nGradescope results written to: ${outputPath}`);
      console.log(`Score: ${this.results.score}/${this.results.max_score}`);
    } catch (error) {
      console.error('Error writing Gradescope results:', error);
    }
  }

  processSuite(suite) {
    if (suite.type === 'suite') {
      // Process nested suites
      suite.tasks?.forEach(task => this.processSuite(task));
    } else if (suite.type === 'test') {
      // Process individual test
      const test = {
        name: this.getFullTestName(suite),
        score: 0,
        max_score: this.getTestScore(suite),
        status: suite.result?.state === 'pass' ? 'passed' : 'failed'
      };

      if (test.status === 'passed') {
        test.score = test.max_score;
      } else {
        // Add error output for failed tests
        const errors = suite.result?.errors || [];
        if (errors.length > 0) {
          test.output = errors.map(e => {
            if (e.message) return e.message;
            if (e.stack) return e.stack;
            return String(e);
          }).join('\n\n');
        }
      }

      this.results.tests.push(test);
    }
  }

  getFullTestName(task) {
    const names = [];
    let current = task;
    
    while (current) {
      if (current.name) {
        names.unshift(current.name);
      }
      current = current.suite;
    }
    
    return names.join(' > ');
  }

  getTestScore(task) {
    // Check for score in test name (e.g., "test name [5 points]" or "test name (10pts)")
    const nameMatch = task.name.match(/\[(\d+)\s*(?:points?|pts?)\]|\((\d+)\s*(?:points?|pts?)\)/i);
    if (nameMatch) {
      return parseInt(nameMatch[1] || nameMatch[2]);
    }

    // Check for meta.score in test context
    if (task.meta?.score) {
      return parseInt(task.meta.score);
    }

    // Default to 1 point per test
    return 1;
  }
}
