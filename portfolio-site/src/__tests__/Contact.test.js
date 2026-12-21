
import { describe, expect, it, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import Contact from '../pages/Contact.vue'

describe('Contact.vue', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it.each(['', 'Project collaboration'])(
    'identifies the website in the email draft for reason %s',
    async (reason) => {
      const wrapper = mount(Contact, {
        global: {
          stubs: ['RouterLink'],
        },
      })

      await wrapper.get('#contact-name').setValue('Taylor Example')
      await wrapper.get('#contact-email').setValue('taylor@example.com')
      await wrapper.get('#contact-reason').setValue(reason)
      await wrapper.get('#contact-message').setValue('A project & a question?')

      const location = { href: '' }

      vi.stubGlobal('window', new Proxy(window, {
        get: (target, property) =>
          property === 'location'
            ? location
            : Reflect.get(target, property, target),
      }))

      await wrapper.find('form').trigger('submit')

      const draft = new URL(location.href)

      expect(draft.protocol).toBe('mailto:')
      expect(draft.searchParams.get('subject')).toBe(
        reason
          ? `${reason} — Taylor Example`
          : 'Portfolio enquiry from Taylor Example'
      )

      expect(draft.searchParams.get('body')).toBe(
        'A project & a question?\n\nReply to: taylor@example.com\n\nSent from the Larrayne.dev website contact form.'
      )

      expect(wrapper.get('[role="status"]').text()).toContain(
        'ready to review and send'
      )

      wrapper.unmount()
    }
  )

  it('marks required fields for native browser validation', () => {
    const wrapper = mount(Contact, {
      global: {
        stubs: ['RouterLink'],
      },
    })

    expect(wrapper.get('#contact-name').attributes('required')).toBeDefined()
    expect(wrapper.get('#contact-email').attributes('required')).toBeDefined()
    expect(wrapper.get('#contact-message').attributes('required')).toBeDefined()
  })
})
