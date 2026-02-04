export interface Node {
  id: number;
  parent?: number | null;
  title: string;
  created_at?: Date | null;
  updated_at?: Date | null;
}

export type CreateNode = {
    parent: number;
    locales: string[];
};

export interface Locale {
    locale: string;
    label: string;
}

export interface PropsButton {
    buttonId?: string;
    buttonType?: 'button' | 'submit' | 'reset';
    buttonClass?: string;
    buttonDisabled?: boolean;
}

export interface PropsInput {
    inputId: string;
    inputType?: 'search' | 'text' | 'number' | 'email' | 'password';
    inputClass?: string;
    inputPlaceholder?: string;
    inputValue?: string | number;
}

export interface PropsSelectOption {
    value: string;
    label: string;
    selectClass?: string;
    selectMultiple?: boolean;
}


export interface PropsLoader {
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'white' | 'muted';
}