import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Modal } from "./Modal";
import { Button } from "./Button";

const meta: Meta<typeof Modal> = {
  title: "Components/Modal",
  component: Modal
};
export default meta;
type Story = StoryObj<typeof Modal>;

export const Demo: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>Open Modal</Button>
        <Modal open={open} onClose={() => setOpen(false)} title="Confirm">
          <p>Are you sure you want to proceed?</p>
        </Modal>
      </div>
    );
  }
};
