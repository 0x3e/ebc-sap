import {Counter} from "./counter.mjs"
import * as h from "./helpers.mjs"

export class ControlSignals {
  #counter = new Counter(3)

  constructor() {
    this.#counter.setOUT(false)
    this.#counter.setENABLE(false)
    this.#counter.setJUMP(h.nibbles.x0)
  }
}
