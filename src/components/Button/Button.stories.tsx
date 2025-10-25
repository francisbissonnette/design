import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

type Story = StoryObj<typeof Button>;

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered'
  },
  argTypes: {
    onClick: { action: 'click' }
  },
  args: {
    children: 'Primary Button'
  }
};

export default meta;

export const Primary: Story = {};

export const Secondary: Story = {
  args: {
    kind: 'secondary',
    children: 'Secondary Button'
  }
};

export const Ghost: Story = {
  args: {
    kind: 'ghost',
    children: 'Ghost Button'
  }
};

export const Danger: Story = {
  args: {
    kind: 'danger',
    children: 'Danger Button'
  }
};

export const Playground: Story = {
  args: {
    size: 'md',
    fullWidth: false
  }
};
