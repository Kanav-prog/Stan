import { creator } from '../../../lib/auth'
import { sync } from '../../../lib/pay'
import Form from '../../../ui/Form'
export default async function Page({ searchParams }) {
  const q = await searchParams
  let u = await creator()
  if (q.sync && u.customer) {
    await sync(u.customer)
    u = await creator()
  }
  return (
    <>
      <h1>Settings</h1>
      <section className="panel stack">
        <h2>Store profile</h2>
        <Form action="profile">
          <label>
            Display name
            <input name="name" required defaultValue={u.name} maxLength={60} />
          </label>
          <label>
            Bio
            <textarea name="bio" defaultValue={u.bio} maxLength={180} />
          </label>
          <button className="btn">Save profile</button>
          {q.saved && <small>Profile saved.</small>}
        </Form>
      </section>
      <section className="panel stack">
        <h2>{u.pro ? 'Sprig Pro' : 'Free plan'}</h2>
        <p>Publish up to three products for free or unlock unlimited listings for $9/month.</p>
        <Form action="billing">
          <button className="btn">{u.pro ? 'Manage subscription' : 'Upgrade to Pro'}</button>
        </Form>
      </section>
    </>
  )
}
