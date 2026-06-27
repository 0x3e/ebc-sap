import {describe, eq, it} from "../lib/test.mjs"
import {Counter} from "../src/counter.mjs"
import * as h from "../src/helpers.mjs"

describe("Counter", () => {
  it("count", () => {
    const pc = new Counter(4)
    pc.OUT = false
    pc.ENABLE = false
    pc.JUMP = h.nibbles.x0
    pc.CLK = true
    pc.CLK = false
    pc.CLK = true
    pc.CLK = false
    eq(
      pc.toString(),
      '{"type":"Counter","OUT":false,"JUMP":false,"ENABLE":false,"CLK":false,"Q":[false,false,false,false]}',
    )
    pc.ENABLE = true
    pc.CLK = true
    pc.CLK = false
    eq(
      pc.toString(),
      '{"type":"Counter","OUT":false,"JUMP":false,"ENABLE":true,"CLK":false,"Q":[true,false,false,false]}',
    )
    pc.CLK = true
    pc.CLK = false
    pc.CLK = true
    pc.CLK = false
    eq(
      pc.toString(),
      '{"type":"Counter","OUT":false,"JUMP":false,"ENABLE":true,"CLK":false,"Q":[true,true,false,false]}',
    )
    pc.ENABLE = false
    pc.JUMP = [true, false, true, false]
    pc.CLK = true
    pc.CLK = false
    pc.CLK = true
    pc.CLK = false

    eq(
      pc.toString(),
      '{"type":"Counter","OUT":false,"JUMP":false,"ENABLE":false,"CLK":false,"Q":[true,false,true,false]}',
    )
  })
})
