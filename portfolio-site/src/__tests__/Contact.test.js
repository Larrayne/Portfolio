import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import Contact from '../pages/Contact.vue'

describe('Contact.vue', () => {
  it.each(['', 'Project collaboration'])('identifies the website in the email draft for reason %s', async (reason) => {
    const wrapper = mount(Contact, { global: { stubs: ['RouterLink'] } })
    await wrapper.get('#contact-name').setValue('Taylor Example')
    await wrapper.get('#contact-email').setValue('taylor@example.com')
    await wrapper.get('#contact-reason').setValue(reason)
    await wrapper.get('#contact-message').setValue('A project & a question?')

    const location = { href: '' }
    vi.stubGlobal('window', new Proxy(window, {
      get: (target, property) => property === 'location' ? location : Reflect.get(target, property, target)
    }))
    try {
      await wrapper.find('form').trigger('submit')

      const draft = new URL(location.href)
      expect(draft.protocol).toBe('mailto:')
      expect(draft.searchParams.get('subject')).toBe(
        reason ? `${reason} — Taylor Example` : 'Portfolio enquiry from Taylor Example'
      )
      expect(draft.searchParams.get('body')).toBe(
        'A project & a question?\n\nReply to: taylor@example.com\n\nSent from the Larrayne.dev website contact form.'
      )
    } finally {
      vi.unstubAllGlobals()
      wrapper.unmount()
    }
  })

  it('prompts the visitor to correct invalid details', async () => {
    const wrapper = mount(Contact)

    await wrapper.find('form').trigger('submit')

    expect(wrapper.get('[role="status"]').text()).toContain('Please fill in your name')
    expect(wrapper.find('a.underline[href^="mailto:"]').exists()).toBe(false)
  })

  it('prepares an email draft without claiming it was sent', async () => {
    const wrapper = mount(Contact)

    await wrapper.get('#contact-name').setValue('Taylor Example')
    await wrapper.get('#contact-email').setValue('taylor@example.com')
    await wrapper.get('#contact-message').setValue('I would like to discuss a project.')
    await wrapper.find('form').trigger('submit')

    const draftLink = wrapper.get('a.underline[href^="mailto:"]')
    expect(draftLink.text()).toBe('Open email draft')
    expect(decodeURIComponent(draftLink.attributes('href'))).toContain('subject=Portfolio enquiry from Taylor Example')
    expect(decodeURIComponent(draftLink.attributes('href'))).toContain('Reply to: taylor@example.com')
    expect(wrapper.get('[role="status"]').text()).toContain('Review and send it there.')
    expect(wrapper.get('[role="status"]').text()).not.toContain('Message sent')
  })
})
