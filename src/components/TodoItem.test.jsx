import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TodoItem from './TodoItem';

vi.mock('react-redux', () => ({
  useDispatch: () => vi.fn(),
}));

describe('Komponen TodoItem', () => {
  const mockItemBelumSelesai = {
    id: 1,
    title: 'Belajar Unit Testing',
    completed: false,
  };

  it('harus merender teks tugas dengan benar', () => {
    // 1. Render komponen dengan data palsu
    render(<TodoItem item={mockItemBelumSelesai} />);
    
    // 2. Cek apakah teksnya ada di layar
    const elemenTeks = screen.getByText('Belajar Unit Testing');
    expect(elemenTeks).toBeInTheDocument();
  });

  it('harus cocok dengan snapshot (Snapshot Testing)', () => {
    // Snapshot akan menyimpan struktur HTML komponen ke dalam sebuah file
    const { container } = render(<TodoItem item={mockItemBelumSelesai} />);
    expect(container).toMatchSnapshot();
  });
});