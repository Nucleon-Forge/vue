import { assertSafeExpression } from "compiler/helpers"

describe('assertSafeExpression', () => {
    const safeExpressions = [
        'a + b',
        'user.name',
        'items[0]',
        'foo_bar$',
        '_protoValue',
        'someFunction()',
    ]

    safeExpressions.forEach(exp => {
        it(`should allow safe expression: "${exp}"`, () => {
            expect(() => assertSafeExpression(exp)).not.toThrow()
        })
    })

    const unsafeExpressions = [
        'constructor',
        '__proto__',
        'prototype',
        'Function',
        'window',
        'self',
        'globalThis',
        'obj.__proto__',
        'Function("alert(1)")',
        'window.location',
    ]

    unsafeExpressions.forEach(exp => {
        it(`should block unsafe expression: "${exp}"`, () => {
            expect(() => assertSafeExpression(exp)).toThrowError(
                new Error(`Unsafe template expression blocked: "${exp}"`)
            )
        })
    })
})
