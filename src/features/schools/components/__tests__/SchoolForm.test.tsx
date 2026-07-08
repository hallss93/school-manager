import {
  fireEvent,
  renderWithProviders,
  screen,
  waitFor,
} from '@/test/renderWithProviders';

import { SchoolForm } from '../SchoolForm';

describe('SchoolForm', () => {
  it('renderiza os campos e o botão de cadastro por padrão', () => {
    renderWithProviders(<SchoolForm onSubmit={jest.fn()} />);

    expect(screen.getByText('Nome da escola')).toBeTruthy();
    expect(screen.getByText('Endereço')).toBeTruthy();
    expect(screen.getByText('Cadastrar escola')).toBeTruthy();
  });

  it('usa o rótulo de edição quando mode="edit"', () => {
    renderWithProviders(<SchoolForm mode="edit" onSubmit={jest.fn()} />);

    expect(screen.getByText('Salvar alterações')).toBeTruthy();
  });

  it('exibe erros de validação ao enviar vazio', async () => {
    const onSubmit = jest.fn();
    renderWithProviders(<SchoolForm onSubmit={onSubmit} />);

    fireEvent.press(screen.getByText('Cadastrar escola'));

    await waitFor(() => {
      expect(
        screen.getByText('Nome deve ter ao menos 3 caracteres'),
      ).toBeTruthy();
    });
    expect(screen.getByText('Endereço é obrigatório')).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('chama onSubmit com os dados válidos', async () => {
    const onSubmit = jest.fn();
    renderWithProviders(<SchoolForm onSubmit={onSubmit} />);

    fireEvent.changeText(
      screen.getByPlaceholderText('Ex.: EMEF João da Silva'),
      'Escola Nova',
    );
    fireEvent.changeText(
      screen.getByPlaceholderText('Ex.: Rua das Flores, 123 - Centro'),
      'Avenida Brasil, 500',
    );

    fireEvent.press(screen.getByText('Cadastrar escola'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });
    expect(onSubmit.mock.calls[0][0]).toEqual({
      name: 'Escola Nova',
      address: 'Avenida Brasil, 500',
    });
  });

  it('preenche os campos a partir de defaultValues', () => {
    renderWithProviders(
      <SchoolForm
        mode="edit"
        defaultValues={{ name: 'Escola X', address: 'Rua Y, 10' }}
        onSubmit={jest.fn()}
      />,
    );

    expect(screen.getByDisplayValue('Escola X')).toBeTruthy();
    expect(screen.getByDisplayValue('Rua Y, 10')).toBeTruthy();
  });
});
