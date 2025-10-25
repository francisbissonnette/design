import type { Meta, StoryObj } from '@storybook/react';
import { Grid, Row, Column } from './Grid';
import { Card } from '../Card/Card';

type Story = StoryObj<typeof Grid>;

const meta: Meta<typeof Grid> = {
  title: 'Components/Grid',
  component: Grid,
  parameters: {
    layout: 'padded'
  }
};

export default meta;

export const Responsive: Story = {
  render: () => (
    <Grid>
      <Row>
        <Column span={8} md={16} sm={4}>
          <Card title="Column 1" subtitle="Span 8 (md 16, sm 4)">
            Use the grid to build responsive layouts consistent with Carbon guidelines.
          </Card>
        </Column>
        <Column span={8} md={16} sm={4}>
          <Card title="Column 2" subtitle="Span 8 (md 16, sm 4)">
            Columns collapse at medium and small breakpoints, mirroring Carbon behavior.
          </Card>
        </Column>
      </Row>
      <Row>
        <Column span={4} md={8} sm={4}>
          <Card title="Column" subtitle="Span 4 (md 8, sm 4)">
            Use different spans per breakpoint for flexible compositions.
          </Card>
        </Column>
        <Column span={4} md={8} sm={2}>
          <Card title="Column" subtitle="Span 4 (md 8, sm 2)">
            Combine layout components with core primitives.
          </Card>
        </Column>
        <Column span={4} md={8} sm={2}>
          <Card title="Column" subtitle="Span 4 (md 8, sm 2)">
            Adjust spans for edge cases like sidebars or cards.
          </Card>
        </Column>
        <Column span={4} md={8} sm={4}>
          <Card title="Column" subtitle="Span 4 (md 8, sm 4)">
            Align your grids with Carbon's 16 column baseline.
          </Card>
        </Column>
      </Row>
    </Grid>
  )
};
