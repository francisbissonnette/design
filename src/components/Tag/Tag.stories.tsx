import type { Meta, StoryObj } from '@storybook/react';
import { Tag } from './Tag';

type Story = StoryObj<typeof Tag>;

const meta: Meta<typeof Tag> = {
  title: 'Components/Tag',
  component: Tag,
  parameters: {
    layout: 'centered'
  },
  args: {
    children: 'Label'
  }
};

export default meta;

export const Gray: Story = {};

export const Filter: Story = {
  args: {
    filter: true
  }
};

export const ColorPalette: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <Tag type="gray">Gray</Tag>
      <Tag type="blue">Blue</Tag>
      <Tag type="green">Green</Tag>
      <Tag type="red">Red</Tag>
      <Tag type="magenta">Magenta</Tag>
    </div>
  )
};
