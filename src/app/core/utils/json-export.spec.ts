import { Topic } from '@core/models';
import { exportTopicsJson } from './json-export';

function topic(name: string): Topic {
  return { id: `topic-${name}`, name, questions: [] };
}

describe('exportTopicsJson', () => {
  it('downloads a JSON file containing the topics', async () => {
    const topics = [topic('React')];
    const createObjectURL = vi.fn().mockReturnValue('blob:mock-url');
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('URL', { ...URL, createObjectURL, revokeObjectURL });

    const anchor = document.createElement('a');
    const click = vi.spyOn(anchor, 'click').mockImplementation(() => {});
    vi.spyOn(document, 'createElement').mockReturnValue(anchor);

    exportTopicsJson(topics);

    expect(createObjectURL).toHaveBeenCalledTimes(1);
    const blob: Blob = createObjectURL.mock.calls[0][0];
    expect(blob.type).toBe('application/json');
    expect(anchor.download).toBe('interview-questions.json');
    expect(anchor.href).toContain('blob:mock-url');
    expect(click).toHaveBeenCalledTimes(1);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-url');

    const text = await blob.text();
    expect(JSON.parse(text)).toEqual(topics);

    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });
});
