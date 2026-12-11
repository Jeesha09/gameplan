import { get, set, del, clear, createStore } from 'idb-keyval'

export interface PollReceipt {
  user: string
  option: string
  receipt: string
}

const store = createStore('gameplan-poll-receipts', 'receipts')

export async function getPollReceipt(poll: string, user: string): Promise<PollReceipt | null> {
  try {
    const record = await get<PollReceipt>(poll, store)
    return record?.user === user ? record : null
  } catch {
    return null
  }
}

export function savePollReceipt(poll: string, record: PollReceipt): Promise<void> {
  return set(poll, record, store).catch(() => {})
}

export function deletePollReceipt(poll: string): Promise<void> {
  return del(poll, store).catch(() => {})
}

/** Wipes every saved receipt. Only on a user switch: after logout the same person may return. */
export function clearPollReceipts(): Promise<void> {
  return clear(store)
}
