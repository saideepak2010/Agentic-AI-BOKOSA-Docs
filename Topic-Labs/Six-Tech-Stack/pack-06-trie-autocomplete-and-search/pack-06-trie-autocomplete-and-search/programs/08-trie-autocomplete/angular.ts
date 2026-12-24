import { Component, computed, signal } from "@angular/core";
import { TrieAutocomplete } from "./nodejs";

@Component({
  selector: "app-sku-autocomplete",
  template: `
    <input [value]="query()" (input)="query.set($any($event.target).value)" placeholder="Search SKU..." />
    <ul>
      @for (item of suggestions(); track item) {
        <li>{{ item }}</li>
      }
    </ul>
  `,
})
export class SkuAutocompleteComponent {
  private trie = new TrieAutocomplete();
  query = signal("par");

  constructor() {
    ["parcel box", "parcel tape", "padded mailer", "pallet wrap"].forEach(s => this.trie.insert(s));
  }

  suggestions = computed(() => this.trie.suggest(this.query(), 5));
}
