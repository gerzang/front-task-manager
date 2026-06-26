import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import App from './App';

// Mock del objeto fetch global para simular respuestas del backend en las pruebas
global.fetch = vi.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve([
      { id: 1, title: 'Tarea de Prueba 1', completed: false },
      { id: 2, title: 'Tarea de Prueba 2', completed: true }
    ])
  })
);

describe('Pruebas unitarias para el componente App', () => {
  it('Verifica que el título de la aplicación ("Gestor de Tareas") se renderiza correctamente', async () => {
    render(<App />);
    
    // Esperar a que la carga de tareas finalice para evitar advertencias de act() por cambios de estado asíncronos
    await waitFor(() => {
      expect(screen.queryByText(/Cargando tus tareas.../i)).not.toBeInTheDocument();
    });

    // Usamos getByRole con heading para asegurarnos de seleccionar el h1 y evitar coincidir con el footer
    const titleElement = screen.getByRole('heading', { name: /Gestor de Tareas/i, level: 1 });
    expect(titleElement).toBeInTheDocument();
  });

  it('Verifica que el botón o input para "Añadir" tarea está presente en la interfaz', async () => {
    render(<App />);
    
    // Esperar a que la carga de tareas finalice
    await waitFor(() => {
      expect(screen.queryByText(/Cargando tus tareas.../i)).not.toBeInTheDocument();
    });

    // Validar input mediante el placeholder
    const inputElement = screen.getByPlaceholderText(/¿Qué necesitas hacer hoy\?/i);
    expect(inputElement).toBeInTheDocument();

    // Validar presencia del botón por su rol o su texto
    const buttonElement = screen.getByRole('button', { name: /Añadir/i });
    expect(buttonElement).toBeInTheDocument();
  });
});
