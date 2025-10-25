import type { Meta, StoryObj } from '@storybook/react';
import { ThemeProvider } from './ThemeProvider';
import { Card } from '../Card/Card';
import { Button } from '../Button/Button';

type Story = StoryObj<typeof ThemeProvider>;

const meta: Meta<typeof ThemeProvider> = {
  title: 'Foundations/ThemeProvider',
  component: ThemeProvider,
  parameters: {
    layout: 'fullscreen'
  },
  args: {
    theme: 'white'
  },
  argTypes: {
    theme: {
      control: 'select',
      options: ['white', 'g10', 'g90', 'g100']
    }
  }
};

export default meta;

export const Playground: Story = {
  render: (args) => (
    <ThemeProvider {...args}>
      <main style={{ minHeight: '100vh', padding: '3rem' }}>
        <Card
          title="Theme aware surface"
          subtitle="Switch between Carbon themes to preview tokens."
          actions={<Button kind="primary">Primary action</Button>}
        >
          ThemeProvider applies Carbon-inspired tokens via CSS custom properties. Toggle between light
          and dark themes to see color tokens update live.
        </Card>
      </main>
    </ThemeProvider>
  )
};
