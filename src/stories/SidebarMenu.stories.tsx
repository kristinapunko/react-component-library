import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import SidebarMenu from '../components/SidebarMenu/SidebarMenu';
import { GiHamburgerMenu } from 'react-icons/gi';


const meta: Meta<typeof SidebarMenu> = {
  title: 'Navigation/SidebarMenu',
  component: SidebarMenu,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SidebarMenu>;

const sampleMenu = [
  { label: 'Home' },
  {
    label: 'Services',
    children: [
      { label: 'Web Development' },
      { label: 'Design' },
    ],
  },
  {
    label: 'Contact',
    children: [
      { label: 'Email' },
      { label: 'Phone' },
    ],
  },
];

const oneLevel = [
  { label: 'Home' },
  {
    label: 'Services',
  },
  {
    label: 'Contact',
  },
];

const twoLevel = [
  { label: 'Home' },
  {
    label: 'Services',
    children: [
      { label: 'Web Development' },
      { label: 'Design' },
    ],
  },
  {
    label: 'Contact',
    children: [
      { label: 'Email' },
      { label: 'Phone' },
    ],
  },
];

export const Default: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(true);
    return (
      <div>
        <GiHamburgerMenu onClick={() => setIsOpen(!isOpen)}/>
        <SidebarMenu
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          menuItems={sampleMenu}
        />
      </div>
    );
  },
};

export const OneLevelOpen = () => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <SidebarMenu
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      menuItems={oneLevel}
        />
  );
};

export const TwoLevelOpen = () => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <SidebarMenu
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      menuItems={twoLevel}
    />
  );
};