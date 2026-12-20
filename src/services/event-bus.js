/**
 * Minimalna szyna zdarzeń między komponentami (zamiast biblioteki mitt).
 */
const handlers = new Map()

export const EventBus = {
  on (type, handler) {
    if (!handlers.has(type)) {
      handlers.set(type, [])
    }
    handlers.get(type).push(handler)
  },
  emit (type, data) {
    for (const handler of handlers.get(type) ?? []) {
      handler(data)
    }
  },
}
