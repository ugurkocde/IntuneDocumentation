// @vitest-environment jsdom

import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ExportModal, type ExportState } from "../export-modal";
import { TenuVaultPromo } from "../tenuvault-promo";

afterEach(cleanup);

function renderExport(state: Partial<ExportState>, collectionWarningCount = 0) {
  render(
    <ExportModal
      isOpen
      onClose={vi.fn()}
      onExport={vi.fn()}
      onStateChange={vi.fn()}
      config={{
        selectedCount: 2,
        policyTypes: [{ name: "Settings Catalog", count: 2 }],
        collectionWarningCount,
      }}
      state={{
        selectedFormat: "pdf-detailed",
        includeComplianceEvidence: true,
        isExporting: false,
        exportComplete: true,
        exportError: null,
        exportErrors: [],
        exportStats: null,
        currentStage: 4,
        overallProgress: 100,
        ...state,
      }}
    />,
  );
}

function expectHomeLink() {
  const link = screen.getByRole("link", { name: "Explore TenuVault" });
  expect(link).toHaveAttribute("href", "https://tenuvault.com/");
  expect(link).toHaveAttribute("target", "_blank");
  expect(link).toHaveAttribute("rel", "noopener noreferrer");
}

describe("TenuVault promotions", () => {
  it("links the homepage card to TenuVault", () => {
    render(<TenuVaultPromo placement="homepage" />);
    expectHomeLink();
  });

  it("keeps the policy breakdown available alongside the successful export link", async () => {
    const user = userEvent.setup();
    renderExport({});
    expectHomeLink();
    expect(screen.getByText(/Settings Catalog/)).not.toBeVisible();
    await user.click(screen.getByText("Exported policy types (1)"));
    expect(screen.getByText(/Settings Catalog/)).toBeVisible();
    expect(screen.getByRole("button", { name: "Done" })).toBeVisible();
  });

  it.each([
    { exportComplete: false },
    { exportComplete: false, isExporting: true },
    { exportError: "Download failed" },
    {
      exportErrors: [
        {
          policyName: "Example",
          policyType: "Catalog",
          error: "Missing settings",
        },
      ],
    },
  ])("omits the card for incomplete or failed exports %j", (state) => {
    renderExport(state);
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("leaves the policy breakdown expanded for collection warnings", () => {
    renderExport({}, 1);
    expect(screen.getByText(/Settings Catalog/)).toBeVisible();
    expect(screen.queryByRole("link")).toBeNull();
  });
});
