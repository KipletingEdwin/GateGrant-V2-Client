
const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms))

/** @param {{ status?: string }} [filters] @returns {Promise<import('../types').Request[]>} */
export async function listRequests({ status } = {}) {
  await delay()
  const sorted = [...requests].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  return status ? sorted.filter((r) => r.status === status) : sorted
}


