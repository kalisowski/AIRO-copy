export interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'search';
  onBlur?: () => void;
  disabled?: boolean;
  error?: string | undefined;
  onLocate?: (lat: number, lng: number) => void;
}
