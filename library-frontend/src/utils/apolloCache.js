import { ALL_BOOKS } from '../queries'

const uniqById = (books) => {
  const seen = new Set()
  return books.filter((item) => {
    if (seen.has(item.id)) {
      return false
    }
    seen.add(item.id)
    return true
  })
}

export const updateBookCache = (cache, addedBook) => {
  cache.updateQuery({ query: ALL_BOOKS }, (data) => {
    if (!data?.allBooks) {
      return undefined
    }
    return {
      allBooks: uniqById(data.allBooks.concat(addedBook)),
    }
  })

  for (const genre of addedBook.genres ?? []) {
    cache.updateQuery({ query: ALL_BOOKS, variables: { genre } }, (data) => {
      if (!data?.allBooks) {
        return undefined
      }
      return {
        allBooks: uniqById(data.allBooks.concat(addedBook)),
      }
    })
  }
}
