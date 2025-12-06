import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ToastText } from '@/shared/components/ui/ToastText.tsx';

describe('ToastText', () => {
  it('renders the reaction and message', () => {
    render(<ToastText reaction="Success!" text="It worked." />);

    expect(screen.getByText('Success!')).toBeInTheDocument();
    expect(screen.getByText('It worked.')).toBeInTheDocument();
  });
});
