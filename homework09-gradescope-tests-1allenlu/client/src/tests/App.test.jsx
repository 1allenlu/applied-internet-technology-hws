// App.test.jsx
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../components/App.jsx'

describe('App', () => {
  it('displays header, "Join some clubs!" [25 points]', () => {
    render(<App />);
    const h1 = screen.getByText('Joins some clubs!')
    expect(h1).toBeInTheDocument()
  })

  it('contains one dt element per club retrieved from api (4 clubs total) [15 points]', async () => {
    const { container } = render(<App />)

    await waitFor(() => {
      const dts = container.querySelectorAll('dt')
      expect(dts).toHaveLength(4)
    })
  })

  it('contains dt elements that have the names of the clubs in order (WinC, tech@nyu, etc.) [15 points]', async () => {
    const { container } = render(<App />)

    await waitFor(() => {
      const dts = container.querySelectorAll('dt')
      const clubs = ['WinC', 'tech@nyu', 'BUGS@NYU', 'ACM']
      expect(dts).toHaveLength(4)

      for(let i = 0; i < dts.length; i++) {
      	expect(dts[i].textContent).toContain(clubs[i])
	  }
    })
  })

  it('displays each member under the correct club name [15 points]', async () => {
    const { container } = render(<App />)

    // Wait for clubs to load
    await waitFor(() => {
      const dts = container.querySelectorAll('dt')
      expect(dts).toHaveLength(4)
    })

    // Get all club divs
    const clubDivs = container.querySelectorAll('div > dt')

    // Expected data: club name and their members
    const expectedClubs = [
      { name: 'WinC', members: ['Alice', 'Bob', 'Hello'] },
      { name: 'tech@nyu', members: ['Bob', 'Carol'] },
      { name: 'BUGS@NYU', members: ['Carol', 'Dave'] },
      { name: 'ACM', members: ['Eve'] }
    ]

    // Check each club
    for(let i = 0; i < expectedClubs.length; i++) {
      const clubDiv = clubDivs[i].parentElement
      const dt = clubDiv.querySelector('dt')
      const dds = clubDiv.querySelectorAll('dd')

      // Check club name
      expect(dt.textContent).toContain(expectedClubs[i].name)

      // Check each member for this club
      for(let j = 0; j < expectedClubs[i].members.length; j++) {
        expect(dds[j].textContent).toBe(expectedClubs[i].members[j])
      }
    }
  })

  it('shows exactly one input field when a club (dt) element is clicked [15 points]', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)

    await waitFor(() => {
      const dts = container.querySelectorAll('dt')
      expect(dts).toHaveLength(4)
    })

    // no add member inputs exist yet
    let inputs = container.querySelectorAll('input[placeholder="member name"]')
    expect(inputs).toHaveLength(0)

    const firstDt = container.querySelector('dt')
    await user.click(firstDt)

    inputs = container.querySelectorAll('input[placeholder="member name"]')
    expect(inputs).toHaveLength(1)
  })

  it('shows only one input when clicking on subsequent dt elements [15 points]', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)

    await waitFor(() => {
      const dts = container.querySelectorAll('dt')
      expect(dts).toHaveLength(4)
    })

    const dts = container.querySelectorAll('dt')

    await user.click(dts[0])
    let inputs = container.querySelectorAll('input[placeholder="member name"]')
    expect(inputs).toHaveLength(1)

    await user.click(dts[1])
    inputs = container.querySelectorAll('input[placeholder="member name"]')
    expect(inputs).toHaveLength(1)

    await user.click(dts[2])
    inputs = container.querySelectorAll('input[placeholder="member name"]')
    expect(inputs).toHaveLength(1)

    await user.click(dts[3])
    inputs = container.querySelectorAll('input[placeholder="member name"]')
    expect(inputs).toHaveLength(1)
  })
})
