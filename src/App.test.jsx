import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from './App.jsx';

afterEach(cleanup);

function renderRoutes(initialPath, auth = null) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AppRoutes auth={auth} onLogin={vi.fn()} onLogout={vi.fn()} />
    </MemoryRouter>
  );
}

describe('Tostado React frontend', () => {
  it('navigates from the home page to the public menu', async () => {
    const user = userEvent.setup();
    renderRoutes('/');

    await user.click(screen.getByRole('link', { name: /Ver Menú y Ordenar/i }));

    expect(screen.getByRole('heading', { name: '¿Qué deseas tomar?' })).toBeInTheDocument();
  });

  it('redirects a protected route to login without a session', () => {
    renderRoutes('/dashboard');

    expect(screen.getByRole('heading', { name: /Acceso del personal/i })).toBeInTheDocument();
  });

  it('allows authenticated navigation between admin screens', async () => {
    const user = userEvent.setup();
    renderRoutes('/dashboard', { name: 'Administrador Demo', role: 'administrador' });

    await user.click(screen.getByRole('link', { name: /Punto de Venta/i }));

    expect(screen.getByRole('heading', { name: 'Punto de Venta' })).toBeInTheDocument();
  });

  it('filters the menu by category', async () => {
    const user = userEvent.setup();
    renderRoutes('/pedido');

    await user.click(screen.getByRole('button', { name: /Bebidas Frías/i }));

    expect(screen.getByRole('heading', { name: 'Frappé de Chocolate' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Jugo Natural' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Café Americano' })).not.toBeInTheDocument();
  });

  it('updates the cart and rejects an empty checkout', async () => {
    const user = userEvent.setup();
    renderRoutes('/pedido');

    await user.click(screen.getByRole('button', { name: 'Agregar Café Americano' }));
    expect(screen.getByRole('button', { name: /Mi pedido/i })).toHaveTextContent('1');

    await user.click(screen.getByRole('button', { name: /Mi pedido/i }));
    await user.click(screen.getByRole('button', { name: 'Vaciar' }));
    await user.click(screen.getByRole('button', { name: 'Confirmar pedido' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Agrega al menos un producto');
  });
});
