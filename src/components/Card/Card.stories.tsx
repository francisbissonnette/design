import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import { Button } from '../Button/Button';

type Story = StoryObj<typeof Card>;

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'padded'
  },
  args: {
    title: 'Card title',
    subtitle: 'Optional supporting information',
    children:
      'Cards gather content in a structured, dedicated container. Use them to highlight related information and actions.',
    actions: <Button size="sm">Take action</Button>
  }
};

export default meta;

export const Default: Story = {};

export const Flat: Story = {
  args: {
    elevated: false
  }
};
