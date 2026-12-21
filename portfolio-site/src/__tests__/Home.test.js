
import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import Home from '../pages/homePage.vue'

describe('Home.vue', () => {
  it('introduces Larrayne as a Software Engineer and Test Analyst', () => {
    const wrapper = mount(Home, {
      global: {
        stubs: ['RouterLink'],
      },
    })

    expect(wrapper.get('h1').text()).toContain('Software quality.')
    expect(wrapper.text()).toContain('Engineering precision.')
    expect(wrapper.text()).toContain('Hello, I’m Larrayne.')
  })

 it('displays the two selected project previews', () => {
  const wrapper = mount(Home, {
    global: {
      stubs: {
        RouterLink: {
          props: ['to'],
          template: '<a :href="to"><slot /></a>',
        },
      },
    },
  })

  const previews = wrapper.findAll('.work-preview')

  expect(previews).toHaveLength(2)

  expect(previews[0].text()).toContain('Portfolio Site')
  expect(previews[0].text()).toContain('Vue & CI/CD')

  expect(previews[1].text()).toContain('Waste Sorting App')
  expect(previews[1].text()).toContain('REST API')
})

it('provides navigation to projects, about, skills and contact', () => {
    const wrapper = mount(Home, {
      global: {
        stubs: {
          RouterLink: {
            props: ['to'],
            template: '<a :href="to"><slot /></a>',
          },
        },
      },
    })

    const destinations = wrapper.findAll('a')
      .map((link) => link.attributes('href'))

    expect(destinations).toContain('/projects')
    expect(destinations).toContain('/about')
    expect(destinations).toContain('/skills')
    expect(destinations).toContain('/contact')
  })
})
