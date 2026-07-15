// Node/Express + TypeScript gallery API (build variant 5)

export interface Gallery {
  id: number
  name: string
  archived?: string
}

const items: Gallery[] = []
let seq = 0

export function all(): Gallery[] {
  return items
}

export function add(name: string): Gallery {
  const item: Gallery = { id: ++seq, name }
  items.push(item)
  return item
}
