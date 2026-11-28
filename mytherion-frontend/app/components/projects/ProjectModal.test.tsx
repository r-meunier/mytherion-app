import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProjectModal from './ProjectModal';
import { Project } from '@/app/services/projectService';

jest.mock('@/app/store/hooks', () => ({
  useAppDispatch: () => jest.fn(),
  useAppSelector: () => ({ loading: false, error: null }),
}));

const baseProject: Project = {
  id: '1',
  name: 'Aetheria',
  description: '',
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-01-15T10:00:00Z',
  entryCount: 0,
};

const renderModal = (project?: Project) => {
  const { container } = render(<ProjectModal isOpen onClose={() => {}} project={project} />);
  return container.querySelector('select[name="genre"]') as HTMLSelectElement;
};

describe('ProjectModal genre', () => {
  it('starts a new project with no genre', () => {
    const select = renderModal();

    expect(select.value).toBe('');
    expect(select.selectedOptions[0]).toHaveTextContent('No genre');
  });

  it('shows "No genre" when editing a project without a genre', () => {
    const select = renderModal(baseProject);

    expect(select.selectedOptions[0]).toHaveTextContent('No genre');
  });

  it('shows a stored genre that is not in the list instead of "No genre"', () => {
    const select = renderModal({ ...baseProject, genre: 'Fantasy' });

    expect(select.value).toBe('Fantasy');
    expect(select.selectedOptions[0]).toHaveTextContent('Fantasy');
  });

  it('does not duplicate a stored genre that is already in the list', () => {
    const select = renderModal({ ...baseProject, genre: 'Sci-Fi' });

    expect(select.value).toBe('Sci-Fi');
    expect(Array.from(select.options).filter((o) => o.value === 'Sci-Fi')).toHaveLength(1);
  });
});
