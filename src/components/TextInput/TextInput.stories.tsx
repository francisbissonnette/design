import type { Meta, StoryObj } from '@storybook/react';
import { TextInput } from './TextInput';

type Story = StoryObj<typeof TextInput>;

const meta: Meta<typeof TextInput> = {
  title: 'Components/TextInput',
  component: TextInput,
  parameters: {
    layout: 'padded'
  },
  args: {
    label: 'Email address',
    placeholder: 'name@example.com',
    helperText: 'We will use this email to send you updates.'
  }
};

export default meta;

export const Default: Story = {};

export const Invalid: Story = {
  args: {
    invalidText: 'Please provide a valid email address.',
    helperText: undefined
  }
};
