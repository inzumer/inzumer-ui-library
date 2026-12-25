import { expect, userEvent, waitFor, within } from 'storybook/test';

const TAB_PRESSES = 6;

const expectFocusInside = async (dialog: HTMLElement) => {
  await expect(dialog.contains(dialog.ownerDocument.activeElement)).toBe(true);
};

export const checkDialogKeyboard = async (canvasElement: HTMLElement, openerName: string) => {
  const page = within(canvasElement.ownerDocument.body);
  const opener = page.getByRole('button', { name: openerName });

  opener.focus();
  await userEvent.keyboard('{Enter}');
  const dialog = await page.findByRole('dialog');
  await waitFor(() => expect(dialog).toHaveFocus());

  for (let press = 0; press < TAB_PRESSES; press += 1) {
    await userEvent.tab();
    await expectFocusInside(dialog);
  }

  await userEvent.tab({ shift: true });
  await expectFocusInside(dialog);

  await userEvent.keyboard('{Escape}');
  await waitFor(() => expect(page.queryByRole('dialog')).not.toBeInTheDocument());
  await expect(opener).toHaveFocus();

  await userEvent.keyboard('{Enter}');
  await waitFor(() => expect(page.getByRole('dialog')).toHaveFocus());
};
