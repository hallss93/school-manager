import {
  fireEvent,
  renderWithProviders,
  screen,
} from '@/test/renderWithProviders';

import type { School } from '../../types';
import { SchoolCard } from '../SchoolCard';

function makeSchool(overrides: Partial<School> = {}): School {
  return {
    id: 's1',
    name: 'Escola Municipal Central',
    address: 'Rua das Flores, 123',
    classes: [],
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

describe('SchoolCard', () => {
  it('exibe nome e endereço da escola', () => {
    renderWithProviders(<SchoolCard school={makeSchool()} />);

    expect(screen.getByText('Escola Municipal Central')).toBeTruthy();
    expect(screen.getByText('Rua das Flores, 123')).toBeTruthy();
  });

  it('exibe "1 turma" no singular', () => {
    renderWithProviders(
      <SchoolCard
        school={makeSchool({ classes: [{ id: 'c1', name: 'A' }] })}
      />,
    );

    expect(screen.getByText('1 turma')).toBeTruthy();
  });

  it('exibe a contagem no plural para várias turmas', () => {
    renderWithProviders(
      <SchoolCard
        school={makeSchool({
          classes: [
            { id: 'c1', name: 'A' },
            { id: 'c2', name: 'B' },
          ],
        })}
      />,
    );

    expect(screen.getByText('2 turmas')).toBeTruthy();
  });

  it('exibe "0 turmas" quando não há turmas', () => {
    renderWithProviders(<SchoolCard school={makeSchool()} />);

    expect(screen.getByText('0 turmas')).toBeTruthy();
  });

  it('dispara onPress com a escola ao ser pressionado', () => {
    const onPress = jest.fn();
    const school = makeSchool();

    renderWithProviders(<SchoolCard school={school} onPress={onPress} />);

    fireEvent.press(
      screen.getByLabelText('Abrir escola Escola Municipal Central'),
    );

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onPress).toHaveBeenCalledWith(school);
  });

  it('não quebra ao ser pressionado sem onPress', () => {
    renderWithProviders(<SchoolCard school={makeSchool()} />);

    expect(() =>
      fireEvent.press(
        screen.getByLabelText('Abrir escola Escola Municipal Central'),
      ),
    ).not.toThrow();
  });
});
