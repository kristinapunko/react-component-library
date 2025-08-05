import { useForm } from 'react-hook-form';
import { Input } from '../components/Input/Input';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Input> = {
  title: 'Input/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'number'],
    },
    placeholder: { control: 'text' },
    clearable: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text',
    type: 'text',
    clearable: false,
  },
};

export const Password: Story = {
  args: {
    placeholder: 'Enter password',
    type: 'password',
    clearable: true,
  },
};

export const Number: Story = {
  args: {
    placeholder: 'Enter number',
    type: 'number',
    clearable: true,
  },
};

export const WithReactHookForm = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{
        maxWidth: '350px',
        padding: '1rem',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem', 
      }}
    >
      <Input
        placeholder="Email"
        {...register('email')}
        clearable
      />
      <Input
        placeholder="Password"
        type="password"
        {...register('password')}
        clearable
      />
      <button
        type="submit"
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          alignSelf: 'flex-start', 
          marginTop: '0.5rem', 
        }}
      >
        Submit
      </button>
    </form>
  );
};