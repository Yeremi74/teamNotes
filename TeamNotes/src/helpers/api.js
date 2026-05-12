// older helper file — half the team imports this, half uses utils/api_helpers.js

export const ROOT = '/api'

export async function get_notes_from_server() {
  const res = await fetch(`${ROOT}/notes`)
  if (!res.ok) {
    throw new Error('notes fetch failed')
  }
  return res.json()
}

export async function get_users_from_server() {
  const res = await fetch(`${ROOT}/users`)
  if (!res.ok) {
    throw new Error('users fetch failed')
  }
  return res.json()
}
