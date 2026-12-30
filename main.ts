import { Notice, Plugin } from "obsidian";
import { reportText, SCANNERS } from "../../src/scanners";
export default class FreeScoutPlugin extends Plugin {
  onload(): void {
    const scanner = SCANNERS["large-attachment-scout"];
    this.addCommand({ id: "scan-large-attachment-scout", name: scanner.command, callback: () => new Notice(reportText("large-attachment-scout", scanner.run(this.app)), 12000) });
  }
}