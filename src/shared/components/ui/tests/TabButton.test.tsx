import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TabButton from '@/shared/components/ui/tabs/TabButton.tsx';

describe('TabButton', () => {
  it('renders its children inside a button', () => {
    render(<TabButton isSelected={false}>My Tab</TabButton>);
    // find the actual HTML button via its text
    const btn = screen.getByRole('button', { name: 'My Tab' });
    expect(btn).toBeInTheDocument();
  });

  it('forwards click events', () => {
    const handleClick = vi.fn();
    render(
      <TabButton isSelected={false} onClick={handleClick}>
        Click Me
      </TabButton>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Click Me' }));
    expect(handleClick).toHaveBeenCalledOnce();
  });
});
