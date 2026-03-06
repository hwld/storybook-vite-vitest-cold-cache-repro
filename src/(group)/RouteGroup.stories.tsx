import * as Accordion from "@radix-ui/react-accordion";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

function RouteGroupComponent() {
  return (
    <Accordion.Root type="single" collapsible>
      <Accordion.Item value="item-1">
        <Accordion.Trigger>Toggle</Accordion.Trigger>
        <Accordion.Content>Content</Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
}

const meta: Meta<typeof RouteGroupComponent> = {
  component: RouteGroupComponent,
};

export default meta;

type Story = StoryObj<typeof RouteGroupComponent>;

export const Default: Story = {};
