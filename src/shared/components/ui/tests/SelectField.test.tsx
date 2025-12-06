import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SelectField, { SelectBasicProps } from '@/shared/components/ui/input/SelectField.tsx';

describe('SelectField', () => {
  const OPTIONS = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
  ];

  const DEFAULT_PROPS: Omit<SelectBasicProps, 'onChange'> & { onChange: (v: string) => void } = {
    id: 'test-select',
    label: 'Choose one',
    placeholder: 'Pick…',
    value: '',
    disabled: false,
    options: OPTIONS,
    onChange: vi.fn(),
  };

  it('renders label and placeholder', () => {
    render(<SelectField {...DEFAULT_PROPS} />);
    expect(screen.getByText('Choose one')).toBeInTheDocument();
    expect(screen.getByText('Pick…')).toBeInTheDocument();
  });

  it('opens dropdown and calls onChange when selecting an option', () => {
    render(<SelectField {...DEFAULT_PROPS} />);

    // find the placeholder text
    const placeholderEl = screen.getByText('Pick…');
    // climb up to its wrapping <button>
    const triggerButton = placeholderEl.closest('button');
    expect(triggerButton).toBeInstanceOf(HTMLElement);

    // guard against null so we can click safely
    if (!triggerButton) {
      throw new Error('Could not find the SelectTrigger button');
    }

    fireEvent.click(triggerButton);

    // now the options should be in the DOM
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();

    // pick “Bar”
    fireEvent.click(screen.getByText('Option 2'));
    expect(DEFAULT_PROPS.onChange).toHaveBeenCalledWith('option2');
  });
});
