import { projectService } from './projectService';

// projectService builds its own axios instance at import time, so mock `axios.create`.
const mockGet = jest.fn();
jest.mock('axios', () => ({
  __esModule: true,
  default: { create: () => ({ get: (...args: unknown[]) => mockGet(...args) }) },
}));

describe('projectService.exportProject', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('asks for a blob and returns it with the file name from Content-Disposition', async () => {
    const blob = new Blob(['zip']);
    mockGet.mockResolvedValueOnce({
      data: blob,
      headers: { 'content-disposition': "attachment; filename=\"x.zip\"; filename*=UTF-8''%E6%9D%B1%E4%BA%AC-2026-11-24.zip" },
    });

    const result = await projectService.exportProject('p1');

    expect(mockGet).toHaveBeenCalledWith('/api/projects/p1/export', { responseType: 'blob' });
    expect(result).toEqual({ blob, fileName: '東京-2026-11-24.zip' });
  });

  it('rejects with the JSON error body when the server sends it as a Blob', async () => {
    const body = { status: 502, error: 'Bad Gateway', code: 'EXPORT_FAILED', message: 'The image of "Kael" couldn\'t be read.' };
    mockGet.mockRejectedValueOnce({
      response: { status: 502, data: new Blob([JSON.stringify(body)], { type: 'application/json' }) },
    });

    await expect(projectService.exportProject('p1')).rejects.toMatchObject({ response: { data: body } });
  });
});
