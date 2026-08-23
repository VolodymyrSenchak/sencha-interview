import { Topic } from '../models/models';

/**
 * Exports all topics (with their questions and sub-questions) as a
 * downloadable JSON file.
 */
export function exportTopicsJson(topics: Topic[]): void {
  const json = JSON.stringify(topics, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  try {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'interview-questions.json';
    anchor.click();
  } finally {
    URL.revokeObjectURL(url);
  }
}
