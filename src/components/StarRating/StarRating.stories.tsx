import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import StarRating from './StarRating';

// the stars beside a book on the Shelf; pressing the lit last star takes the rating away
const meta = {
  title: 'Components/StarRating',
  component: StarRating,
  args: {
    value: 4,
    label: 'Your rating of One Hundred Years of Solitude',
    onChange: fn(),
  },
} satisfies Meta<typeof StarRating>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Rated: Story = {};

export const NotRated: Story = { args: { value: null } };

export const FiveStars: Story = { args: { value: 5 } };

// a save is on its way: the stars wait
export const Saving: Story = { args: { value: 3, disabled: true } };
