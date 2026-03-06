import type { Meta, StoryObj } from '@storybook/react';
import { FirebaseDemo } from './FirebaseDemo';

const meta: Meta<typeof FirebaseDemo> = { component: FirebaseDemo };
export default meta;
type Story = StoryObj<typeof FirebaseDemo>;
export const Default: Story = {};
