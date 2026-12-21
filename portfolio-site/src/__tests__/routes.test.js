
import { describe, it, expect } from 'vitest'
import router from '../router'

describe('Portfolio routes', () => {
  it('registers all six pages available in the navigation', () => {
    const routes = router.getRoutes()
      .map(({ name, path }) => [name, path])
      .sort(([firstName], [secondName]) =>
        firstName.localeCompare(secondName)
      )

    expect(routes).toEqual([
      ['about', '/about'],
      ['contact', '/contact'],
      ['experience', '/experience'],
      ['home', '/'],
      ['projects', '/projects'],
      ['skills', '/skills'],
    ])
  })
})
