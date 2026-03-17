import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import App from '../App.vue'

describe('App', () => {
  it('mounts renders properly', () => {
    const wrapper = mount(App)
    expect(wrapper.get('h1').text()).toContain('Launch products with a sharper story')
    expect(wrapper.text()).toContain('Start free trial')
    expect(wrapper.text()).toContain('Book a demo')
  })
})
