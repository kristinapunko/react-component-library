import type { Meta, StoryObj } from '@storybook/react';
import { Toast } from '../components/Toast/Toast';

const meta: Meta<typeof Toast> = {
  title: 'Feedback/Toast',
  component: Toast,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'error', 'info', 'warning'],
    },
    duration: {
      control: 'number',
    },
    closable: {
      control: 'boolean',
    },
  },
};
export default meta;

type Story = StoryObj<typeof Toast>;

export const Default: Story = {
  args: {
    message: 'This is a toast message!',
    type: 'info',
    duration: 3000,
  },
};

export const Success: Story = {
  args: {
    message: 'Success',
    type: 'success',
    duration: 3500,
    closable: true,
  },
};

export const Error: Story = {
  args: {
    message: 'Error',
    type: 'error',
    duration: 3000,
    closable: false,
  },
};

export const Warning: Story = {
  args: {
    message: 'Warning',
    type: 'warning',
    duration: 1500,
    closable: true,
  },
};

export const Info: Story = {
    args: {
      message: 'Info',
      type: 'info',
      duration: 2000,
      closable: false,
    },
  };
